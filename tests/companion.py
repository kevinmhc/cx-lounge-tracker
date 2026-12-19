"""Run from repository root. BROWSER=webkit selects simulated WebKit."""
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(browser, url):
    p = browser.new_page(viewport=dict(width=320,height=760))
    p.set_default_timeout(4000)
    errors, dialogs = [], []
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('dialog',lambda d:(dialogs.append(d.message),d.accept()))
    p.add_init_script("""Object.defineProperty(navigator,'geolocation',{value:{
        getCurrentPosition(ok,fail){setTimeout(()=>window.fix?ok({coords:window.fix}):fail(),25)}
    }})""")
    p.goto(url)
    p.click('#intro-skip')
    raw = lambda:p.evaluate("localStorage.getItem('cx-lounge-tracker-v2')")
    settings = lambda:p.click('.tab[data-tab=settings]')
    save = lambda:p.click('[data-sheet-save]')
    close = lambda:p.locator('[data-sheet-close]').last.click()
    assert not p.locator('[data-do=smart]').count()
    settings()
    p.click('[data-do=personal]')
    p.fill('#nickname','Sky <b>')
    save()
    p.click('[data-do=history]')
    p.select_option('#daily-on','On')
    save()
    p.click('[data-do=smart-setup]')
    p.click('#test-smart')
    p.select_option('#smart-airport','HKG')
    p.locator('#smart-choices button').first.click()
    assert 'no visit saved' in p.inner_text('#smart-status')
    close()
    p.select_option('#smart-enabled','On')
    p.select_option('#smart-gps','On')
    save()
    link = p.input_value('#smart-link')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    close()
    p.goto(link+'other')
    p.wait_for_selector('text=This link belongs')
    close()
    p.evaluate('window.fix={latitude:22.31,longitude:113.91,accuracy:50}')
    p.goto(link)
    p.wait_for_selector('#smart-choices button')
    assert p.input_value('#smart-airport')=='HKG' and p.locator('#smart-choices button').count()>1
    close()
    assert 'Sky <b>' in p.inner_text('.welcome')
    p.goto(link)
    p.wait_for_selector('text=Recent reminder')
    assert not p.locator('.sheet').count()
    p.evaluate('window.fix={latitude:1.35,longitude:103.99,accuracy:50}')
    p.click('[data-do=smart]')
    assert 'SIN' in p.inner_text('#pick-lounge-btn')
    assert not json.loads(raw())['visits']
    save()
    assert len(json.loads(raw())['visits'])==1
    p.click('[data-do=smart]')
    p.wait_for_selector('#pick-lounge-btn')
    save()
    assert 'Add another visit' in dialogs[-1]
    p.evaluate('window.fix=null')
    p.click('[data-do=smart]')
    p.wait_for_selector('text=No reliable match')
    p.select_option('#smart-airport','LHR')
    assert p.locator('#smart-choices button').count()==2
    close()
    settings()
    with p.expect_download() as downloaded:
        p.click('[data-action=export]')
    path = downloaded.value.path()
    payload = json.loads(path.read_text())
    assert 'sha256' in payload and 'latitude' not in str(payload) and link.split('=')[-1] not in str(payload)
    before = raw()
    p.set_input_files('#verify-file',path)
    p.wait_for_selector('text=Structure and checksum verified')
    close()
    payload['data']['settings']['nickname']='Altered'
    p.set_input_files('#import-file',dict(name='bad.json',mimeType='application/json',buffer=json.dumps(payload).encode()))
    p.wait_for_selector('text=That file')
    assert raw()==before
    with p.expect_download() as downloaded:
        p.click('[data-do=csv]')
    assert downloaded.value.path().read_text().count('SIN')>=2
    p.click('[data-do=history]')
    p.locator('#history-items button').first.click()
    p.wait_for_selector('#restore-mode')
    assert raw()==before
    close()
    p.evaluate("localStorage.setItem('cx-lounge-tracker-v2','broken')")
    p.reload()
    with p.expect_download() as downloaded:
        p.click('text=Download snapshot')
    assert json.loads(downloaded.value.path().read_text())['data']['visits']==[]
    assert raw()=='broken'
    assert not errors,errors
    print("Personalisation, mock location, consent, cooldown, exports and snapshot preview passed")

with sync_playwright() as pw:
    server = ThreadingHTTPServer(('127.0.0.1',0),Handler)
    Thread(target=server.serve_forever,daemon=True).start()
    browser = pw.webkit.launch() if os.getenv('BROWSER')=='webkit' else pw.chromium.launch(executable_path='/usr/bin/chromium')
    run(browser, f'http://127.0.0.1:{server.server_port}/')
