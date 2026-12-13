"""Run from repository root. BROWSER=webkit selects simulated WebKit."""
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(browser, url):
    page = browser.new_page(viewport={'width': 320, 'height': 750}, timezone_id='UTC')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(5000)
    page.clock.set_fixed_time('2026-06-15T12:00:00Z')
    page.goto(url)
    key = 'cx-lounge-tracker-v2'
    data = dict(version=2, settings=dict(lang='en', currency='HKD'), favorites=[], customLounges=[],
                cycles=[], spends=[], visits=[])

    def visit(lounge, day='2026-06-15', **fields):
        return dict(loungeId=lounge, date=day, **fields)

    def load(rows):
        data['visits'] = [dict(v, id='v'+str(i)) for i, v in enumerate(rows)]
        page.evaluate('([k,d])=>localStorage.setItem(k,JSON.stringify(d))', [key, data])
        page.reload()
        page.click('.tab[data-tab=stats]')
        assert not errors, errors
        assert page.inner_text('.tab[data-tab=stats]') == 'Insights'

    def raw():
        return page.evaluate('k=>localStorage.getItem(k)', key)

    load([visit('bkk-cx', '2026-06-16')])
    assert 'No visits match' in page.inner_text('#view-stats')
    assert not page.locator('.ring, .dna, .recap').count()
    for ids, title in [
        (['hkg-wing-first']*4, 'Taking shape'),
        (['hkg-wing-first']*3+['bkk-cx']*2, 'First Class Regular'),
        (['hkg-bridge']*3+['hkg-deck']*2, 'Creature of Comfort'),
        (['hkg-bridge']*2+['hkg-deck','sfo-cx','bkk-cx'], 'Home Hub Loyalist'),
        (['sfo-cx','yvr-cx','bkk-cx','hkg-deck','lhr-first'], 'Global Nomad'),
        (['sfo-cx','yvr-cx']*2+['bkk-cx'], 'Lounge Explorer'),
        (['sfo-cx','bkk-cx']*3, 'Creature of Comfort'),
    ]:
        load([visit(i) for i in ids])
        assert page.inner_text('.dna h2') == title
        assert page.locator('.dna-list li').count() == 5
        match = page.locator('.dna [aria-current=true]')
        if len(ids) < 5:
            assert match.count() == 0
        else:
            assert match.count() == 1 and title in match.text_content()
    print('Empty, sparse, all profile rules and precedence passed')

    data['cycles'] = [dict(id=k, program=k, start='2025-01-01', end='2026-12-31',
                           currency='HKD', tier='Test') for k in ['A','B']]
    data['settings']['advanced'] = True
    data['spends'] = [dict(id='c', amount=120, currency='HKD', date='2025-01-01', cycle='B')]
    data['favorites'] = ['hkg-deck','sfo-cx']
    def member(lounge, date='2026-06-15', cycle='B'):
        return visit(lounge, date, cycle=cycle, method='Airline membership', cabin='First')
    load([member('hkg-deck', cycle='A'), member('sfo-cx','2025-06-15'),
          member('bkk-cx','2025-06-16'), member('sfo-cx'), member('missing'), member('sfo-cx'),
          member('hkg-deck','2026-06-16'), visit('hkg-deck')])
    before = raw()
    page.select_option('#membership','B')
    assert page.locator('.perspective b').all_text_contents() == ['3','2','1','1']
    assert page.locator('.perspective small').all_text_contents() == ['+2','+1','0','0']
    assert page.locator('.trend b').all_text_contents()[5] == '3'
    categories = page.locator('.distribution').last.inner_text()
    assert 'Mixed' in categories and 'Unknown' in categories and 'First' not in categories
    assert '67%' in page.inner_text('.home-art') and '33%' in page.inner_text('.pair')
    assert 'The Deck' not in page.locator('.profile').text_content()
    assert page.locator('.cost-range span').all_text_contents() == ['#3 · HKD 40.00','#5 · HKD 24.00']
    assert page.locator('.goal progress').get_attribute('value') == '3'
    page.select_option('#year','all')
    assert not page.locator('.recap,.perspective small').count()
    assert page.locator('.perspective b').first.inner_text() == '5'
    page.select_option('#year','2025')
    assert page.locator('.perspective b').first.inner_text() == '2'
    assert page.locator('.perspective small').first.inner_text() == '+2'
    page.select_option('#membership','A')
    assert 'No visits match' in page.inner_text('#view-stats')
    page.select_option('#year','2026')
    assert 'No acquisition cost' in page.inner_text('.cost-range')
    page.select_option('#membership','B')
    assert raw() == before
    page.click('[data-do=open-cost]')
    assert page.input_value('#cycle') == 'B'
    assert 'HKD 24.00' in page.inner_text('.cost-average')
    print('Advanced eligibility, elapsed periods, new lounges, mixed and unknown, cost and navigation passed')

    data['customLounges'] = [dict(id='own', custom=True, name='Garden', airport='AAA')]
    load([visit(i) for i in ['bkk-cx','hkg-pier-business','hkg-wing-first','lhr-business','lhr-first','own']])
    for language in ['en','zh-Hant']:
        for theme in ['Light','Dark']:
            data['settings'].update(lang=language, theme=theme)
            page.evaluate('([k,d])=>localStorage.setItem(k,JSON.stringify(d))', [key, data])
            page.reload()
            page.click('.tab[data-tab=stats]')
            assert page.inner_text('.tab[data-tab=cost]') == ('Cost' if language=='en' else '成本')
            assert page.inner_text('.tab[data-tab=stats]') == ('Insights' if language=='en' else '洞察')
            assert page.locator('html').get_attribute('data-theme') == theme.lower()
            page.locator('.profile details').evaluate_all('els=>els.forEach(el=>el.open=true)')
            names = page.locator('.lounge-ranking .bar-name').all_text_contents()
            assert names == (['BKK','HKG · Pier Business','HKG · Wing First','LHR · Business','LHR · First','AAA · Garden']
                             if language=='en' else ['BKK','HKG · 玉衡堂 商務','HKG · 寰宇堂 頭等','LHR · 商務','LHR · 頭等','AAA · Garden']), names
            for width in [320,375,390,430,768,1280]:
                page.set_viewport_size({'width':width,'height':812})
                assert page.locator('.ring').evaluate_all('''rings=>rings.length===2 && rings.every(r=>{
                    const {width,height}=r.getBoundingClientRect();
                    const hole=getComputedStyle(r,'::before');
                    return width>0 && width===height && hole.width===hole.height;
                })'''), (language,theme,width)
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), (language,theme,width)
            if os.getenv('AXE_PATH'):
                page.add_script_tag(path=os.environ['AXE_PATH'])
                issues = page.evaluate("""async()=> (await axe.run({runOnly:{type:'tag',
                    values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>
                    [v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
                assert not issues, issues
    assert not errors, errors
    print('Expanded profile layouts passed in both themes and languages')


with sync_playwright() as pw:
    server = ThreadingHTTPServer(('127.0.0.1',0),Handler)
    Thread(target=server.serve_forever,daemon=True).start()
    browser = pw.webkit.launch() if os.getenv('BROWSER')=='webkit' else pw.chromium.launch(executable_path='/usr/bin/chromium')
    run(browser, f'http://127.0.0.1:{server.server_port}/')
