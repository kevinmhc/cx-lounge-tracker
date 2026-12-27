"""Run from the repository root. Each scenario uses a clean, synthetic profile."""
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

V1 = 'cx-lounge-tracker-v1'
LIVE = 'cx-lounge-tracker-v2'
PREVIOUS = LIVE + '-previous'
LEGACY = json.loads(Path('tests/legacy.json').read_text())['data']
BROWSER = os.environ.get('BROWSER', 'chromium')


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(browser, url):
    errors = []
    messages = []
    reject = False

    def respond(dialog):
        messages.append(dialog.message)
        if reject:
            dialog.dismiss()
        else:
            dialog.accept()

    def start(records, failure=''):
        p = browser.new_page(viewport={'width': 375, 'height': 812}, locale='en-US')
        p.set_default_timeout(5000)
        p.on('dialog', respond)
        p.on('pageerror', lambda err: errors.append(str(err)))
        p.add_init_script('''(()=>{
          const records = %s;
          for(const [k,v] of Object.entries(records))localStorage.setItem(k,v);
          window.failKey = %s;
          const write = Storage.prototype.setItem;
          Storage.prototype.setItem = function(key,value){
            if(key===window.failKey)throw new DOMException('Synthetic quota','QuotaExceededError');
            write.call(this,key,value);
          };
          if(window.failKey==='read')Storage.prototype.getItem=()=>{
            throw new DOMException('Denied','SecurityError')
          };
        })()''' % (json.dumps(records), json.dumps(failure)))
        p.goto(url)
        if p.is_visible("#intro-skip"):
            p.click("#intro-skip")
        return p

    def raw(key=LIVE):
        return p.evaluate('key=>localStorage.getItem(key)', key)

    def data():
        return json.loads(raw())

    def click(selector):
        p.locator(selector).first.click()

    def act(name):
        click(f'[data-do="{name}"]:visible')

    def tab(name):
        click(f'.tab[data-tab="{name}"]')

    def save():
        click('[data-sheet-save]')

    def cancel():
        click('[data-sheet-close]')

    def export_raw(key, original):
        with p.expect_download() as event:
            click(f'[data-do="recover"][data-arg="{key}"]')
        assert event.value.path().read_bytes() == original.encode(), key

    def preview(payload):
        p.set_input_files('#import-file', dict(name='synthetic.json', mimeType='application/json',
                                               buffer=json.dumps(payload).encode()))
        p.locator('#restore-mode').wait_for()
        assert p.input_value('#restore-mode') == 'merge'

    def capture(name):
        p.set_viewport_size({'width':320,'height':812})
        assert p.locator('.sheet-body').evaluate('el=>el.scrollWidth<=el.clientWidth'), name
        p.set_viewport_size({'width':375,'height':812})
        if BROWSER=='chromium':
            p.locator('#toast-root .notice').wait_for(state='hidden')
            p.wait_for_timeout(350)
            p.screenshot(path='/tmp/qa-'+name+'.png')
            if os.getenv('AXE_PATH'):
                if not p.evaluate('!!window.axe'):
                    p.add_script_tag(path=os.environ['AXE_PATH'])
                issues = p.evaluate('''async()=> (await axe.run({
                  runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}
                })).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])''')
                assert not issues,(name,issues)

    legacy = json.dumps(LEGACY, indent=2)
    for records, fail in [
        ({V1: '{"notes":"未完成…"'}, ''),
        ({V1: legacy, LIVE: 'broken', PREVIOUS: legacy}, ''),
        ({LIVE: json.dumps({**LEGACY, 'version': 999})}, ''),
        ({LIVE: json.dumps({**LEGACY, 'visits': [{'id':'bad'}]})}, ''),
        ({V1: legacy}, LIVE),
    ]:
        p = start(records, fail)
        assert 'Unable to load data' in p.inner_text('body')
        assert p.locator('#app').count()==0
        for key, original in records.items():
            export_raw(key, original)
            assert raw(key)==original
        assert raw()==records.get(LIVE)
        p.close()
    p = start({V1: legacy}, 'read')
    assert 'Unable to load data' in p.inner_text('body')
    assert p.locator('[data-do=recover]').count()==0
    p.close()
    print('QA-001 startup and exact recovery downloads passed')

    p = start({V1: legacy, PREVIOUS: 'earlier'})
    initial = raw()
    p.evaluate('key=>window.failKey=key', LIVE)
    act('log')
    save()
    assert raw()==initial and p.locator('.sheet').count()==1
    assert 'Save failed' in messages[-1]
    assert p.evaluate('window.__cxLoungeTracker.getState().visits.length')==1
    cancel()
    tab('settings')
    incoming = data()
    incoming['settings']['lang']='zh-Hant'
    incoming['favorites']=['personal']
    incoming['visits'][0]['notes']='<b>Conflict</b>'
    incoming['visits'].append({**incoming['visits'][0], 'id':'two'})
    incoming['spends'][0]['description']='Different'
    for key in [PREVIOUS,LIVE]:
        p.evaluate('key=>window.failKey=key', key)
        preview(incoming)
        p.select_option('#restore-mode','replace')
        save()
        assert 'Save failed' in messages[-1]
        assert raw()==initial and raw(PREVIOUS)=='earlier'
        cancel()
    preview(incoming)
    p.select_option('#resolve-0','incoming')
    p.select_option('#resolve-1','local')
    save()
    assert 'Save failed' in messages[-1]
    assert raw()==initial and raw(PREVIOUS)=='earlier'
    cancel()
    print('QA-001 failed live, snapshot, merge and replacement writes preserved original data')

    p.evaluate('window.failKey=""')
    preview(incoming)
    assert '<b>Conflict</b>' in p.inner_text('#merge-preview')
    capture('merge')
    assert p.locator('#resolve-0').evaluate('el=>el.closest(".sheet-body").scrollWidth<=el.closest(".sheet-body").clientWidth')
    save()
    assert raw()==initial and p.locator('.sheet').count()==1
    p.select_option('#resolve-0','incoming')
    p.select_option('#resolve-1','local')
    reject=True
    save()
    assert raw()==initial and raw(PREVIOUS)=='earlier'
    reject=False
    save()
    assert raw(PREVIOUS)==initial
    merged=data()
    assert len(merged['visits'])==2 and merged['visits'][0]['notes']=='<b>Conflict</b>'
    assert merged['spends']==LEGACY['spends'] and merged['settings']['lang']=='en'
    assert merged['favorites']==['personal']
    export_raw(PREVIOUS,initial)
    preview(merged)
    save()
    assert data()==merged and raw(PREVIOUS)==initial
    assert raw(V1)==legacy
    print('QA-002 preview, blocked unresolved merge, cancel, mixed choices and repeat merge passed')

    batch = data()
    batch['spends'] += [dict(batch['spends'][0], id='s2', date='2024-12-31', amount=150),
                        dict(batch['spends'][0], id='s3', date='2025-01-01', amount=200)]
    preview(batch)
    save()
    tab('cost')
    assert 'Unassigned costs' in p.inner_text('#view-cost')
    act('new')
    p.select_option('#tier-choice','Silver')
    for field, value in dict(start='2025-01-01',end='2025-12-31').items():
        p.fill('#'+field,value)
    save()
    assert not any(r.get('cycle') for r in data()['spends'])
    assert data()['cycles'][0]['program']=='Cathay' and data()['cycles'][0]['tier']=='Silver'
    source=data()['cycles'][0]['id']
    act('assign-costs')
    p.fill('#batch-from','2024-12-01')
    p.fill('#batch-to','2024-12-31')
    p.check('#batch-all')
    assert p.locator('#batch-all').evaluate("el=>getComputedStyle(el).appearance!=='none'")
    assert p.locator('#batch-list input:checked').count()==2
    capture('batch')
    reject=True
    save()
    assert not any(r.get('cycle') for r in data()['spends'])
    reject=False
    save()
    assert [r.get('cycle') for r in data()['spends']]==[source,source,None]
    assert 'HKD 12,150.00' in p.inner_text('#view-cost')
    print('QA-004 setup, date range, batch selection and confirmation passed')

    batch=data()
    batch['settings']['primary']=source
    batch['visits'][0]['cycle']=source
    batch['cycles'].append(dict(batch['cycles'][0],id='dest',tier='Second'))
    batch['cycles'].append(dict(batch['cycles'][0],id='outside',tier='Other',start='2025-08-01'))
    tab('settings')
    preview(batch)
    p.select_option('#restore-mode','replace')
    save()
    tab('cost')
    p.select_option('#cycle',source)
    act('remove-cycle')
    assert not p.locator('#move-visits option[value=outside]').count()
    capture('remove')
    save()
    assert data()==batch
    for key in ['visits','spends','primary']:
        p.select_option('#move-'+key,'dest')
    reject=True
    save()
    assert data()==batch
    reject=False
    save()
    after=data()
    assert len(after['cycles'])==2 and after['settings']['primary']=='dest'
    assert after['visits'][0]['cycle']=='dest' and after['spends'][0]['cycle']=='dest'
    print('QA-003 blocked unresolved removal, cancellation and reassignment passed')

    tab('visits')
    journey=p.locator('.journey').inner_html()
    future=dict(after['visits'][0], id='future', date='2099-12-31', cycle='dest',
                method='Airline membership',confirmed=True,guests=5)
    after['cycles'][0]['end']='2099-12-31'
    after['visits'].append(future)
    tab('settings')
    preview(after)
    p.select_option('#restore-mode','replace')
    save()
    tab('visits')
    assert data()['visits'][-1]==future
    assert p.locator('.journey').inner_html()==journey
    assert 'Future · excluded' in p.inner_text('#view-visits')
    assert p.evaluate('window.__cxLoungeTracker.computeStats().total')==2
    click('.future summary')
    act('future')
    assert p.input_value('#visit-date')=='2099-12-31'
    cancel()
    tab('cost')
    p.select_option('#cycle','dest')
    # The same-day visit with ID "two" remains eligible in Essential mode.
    assert p.locator('#view-cost .cost-inputs .pair').filter(has_text='Eligible visits').locator('strong').inner_text()=='2'
    assert 'HKD 6,075.00' in p.inner_text('#view-cost .jade'),p.inner_text('#view-cost')
    tab('settings')
    p.select_option('#mode','Advanced')
    tab('cost')
    assert '—' in p.inner_text('#view-cost .jade')
    tab('visits')
    assert data()['visits'][-1]==future
    click('.future summary')
    act('future')
    p.fill('#visit-date','2025-04-01')
    save()
    assert not p.locator('.future').count()
    tab('cost')
    assert 'HKD 12,150.00' in p.inner_text('#view-cost .jade')
    tab('settings')
    click('[data-set-lang="zh-Hant"]')
    preview(incoming)
    assert '還原預覽' in p.inner_text('.sheet')
    assert '合併' in p.inner_text('#restore-mode')
    cancel()
    tab('cost')
    act('assign-costs')
    assert '分配過往成本' in p.inner_text('.sheet')
    cancel()
    act('remove-cycle')
    assert '移除會籍' in p.inner_text('.sheet')
    cancel()
    assert not errors,errors
    print('QA-005 imported future record retained, reviewable and excluded from actuals')


if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.webkit.launch() if BROWSER=='webkit' else pw.chromium.launch(executable_path='/usr/bin/chromium')
        run(browser, f'http://127.0.0.1:{server.server_port}/')
        server.shutdown()
