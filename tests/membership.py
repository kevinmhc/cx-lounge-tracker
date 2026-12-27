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
    for i,year in enumerate([2025,2026]):
        key_id='cycle'+str(i)
        data['cycles'].append(dict(id=key_id,start=f'{year}-01-01',end=f'{year}-12-31',
             program='Example',tier='Gold',currency='HKD',target=250))
        data['spends'].append(dict(id='s'+str(i),cycle=key_id,date=f'{year}-01-01',amount=12000,currency='HKD'))
        data['visits'] += [dict(id=f'{year}-{j}',date=f'{year}-01-{j:02}',loungeId='hkg-wing-first') for j in range(1,29)]
    for language,theme in [('en','Light'),('zh-Hant','Dark')]:
        data['settings'].update(lang=language,theme=theme)
        page.evaluate('([k,d])=>localStorage.setItem(k,JSON.stringify(d))',[key,data])
        page.reload()
        page.click('.tab[data-tab=cost]')
        page.wait_for_selector('.pace-ring')
        assert page.inner_text('.pace-ring b')=='200'
        assert '20' in page.inner_text('.outlook')
        if os.getenv('CAPTURE'):
            page.screenshot(path='/tmp/cost-'+language+'.png')
        page.click('#cost-analysis summary')
        assert page.locator('.compare-cycle').count()==2
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.select_option('#cycle','cycle0')
        page.click('[data-do=cycle-wrap]')
        label=lambda:page.locator('canvas').get_attribute('aria-label')
        assert '28' in label() and 'Gold' not in label() and 'HKD' not in label()
        page.check('#cycle-money')
        page.check('#cycle-personal')
        assert '428.57' in label() and 'Gold' in label()
        with page.expect_download() as item:page.click('#download')
        assert item.value.path().read_bytes()[:8]==bytes.fromhex('89504e470d0a1a0a')
        page.click('[data-sheet-close]')
        page.click('.tab[data-tab=stats]')
        page.click('[data-do=wrap]')
        assert not page.is_visible('#finance')
        page.click('[data-sheet-close]')
        page.select_option('#membership','cycle1')
        page.click('[data-do=wrap]')
        menu='.story-nav select'
        assert page.locator(menu+' option').count()==7
        page.check('#finance')
        for i in range(1,8):
            page.select_option(menu,str(i))
            assert page.input_value(menu)==str(i) and f'0{i}' in label()
            assert ('HKD' in label())==(i==6)
            with page.expect_download() as download:page.click('#download')
            assert download.value.path().read_bytes()[16:24]==bytes.fromhex('0000043800000780')
            if os.getenv('CAPTURE'):download.value.save_as(f'/tmp/story-{language}-{i}.png')
        page.select_option(menu,'6')
        page.uncheck('#finance')
        assert page.input_value(menu)=='0' and 'HKD' not in label()
        page.uncheck('#personal')
        assert page.locator(menu+' option').count()==4
        page.click('.story-nav button:last-child')
        assert page.input_value(menu)=='1' and 'HKG' not in label()
        page.click('[data-sheet-close]')
        page.click('.tab[data-tab=visits]')
        if os.getenv('CAPTURE'):page.screenshot(path=f'/tmp/home-{language}.png')
    assert not errors,errors
    print('Pace, comparison and private cycle exports passed')

with sync_playwright() as pw:
    server = ThreadingHTTPServer(('127.0.0.1',0),Handler)
    Thread(target=server.serve_forever,daemon=True).start()
    browser = pw.webkit.launch() if os.getenv('BROWSER')=='webkit' else pw.chromium.launch(executable_path='/usr/bin/chromium')
    run(browser, f'http://127.0.0.1:{server.server_port}/')
