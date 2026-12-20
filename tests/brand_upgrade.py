"""Run from the repo root with Playwright and Git history available."""
import json
import os
import shutil
import subprocess
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    offline = False

    def do_GET(self):
        if self.offline:
            self.connection.close()
            return
        super().do_GET()

    def log_message(self, *args):
        pass


def upgrade(browser, revision):
    with tempfile.TemporaryDirectory() as directory:
        root = Path(directory)
        for name in subprocess.check_output(['git','ls-tree','--name-only',revision], text=True).splitlines():
            if name.endswith(('.js','.css','.html','.json','.png','.md')):
                (root/name).write_bytes(subprocess.check_output(['git','show',revision+':'+name]))
                os.utime(root/name,(1609459200,1609459200))
        old = json.loads((root/'manifest.json').read_text())
        new = json.loads(Path('manifest.json').read_text())
        for key in ['id','scope','start_url','display','icons']:
            assert old.get(key) == new.get(key)
        Handler.offline = False
        server = ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=directory))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        context = browser.new_context(viewport={'width':390,'height':844})
        page = context.new_page()
        page.set_default_timeout(8000)
        (root/'seed.html').write_text('<title>Fixture</title>')
        page.goto(url+'seed.html')
        data = json.loads(Path('tests/legacy.json').read_text())['data']
        page.evaluate("d=>localStorage.setItem('cx-lounge-tracker-v1',JSON.stringify(d))",data)
        page.goto(url)
        page.wait_for_function('navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(()=>true)')
        if revision == 'fb6a82d':
            page.wait_for_function("performance.getEntriesByType('navigation')[0].type==='reload'")
        page.reload()
        assert page.evaluate("!!navigator.serviceWorker.controller")
        assert page.title() == old['name']
        snapshot = '()=>({...localStorage})'
        before = page.evaluate(snapshot)
        for path in Path('.').iterdir():
            if path.is_file() and path.suffix in ['.js','.css','.html','.json','.png','.md']:
                shutil.copy(path,root)
        assert (root/"app.js").read_bytes() == Path("app.js").read_bytes()
        page.evaluate('navigator.serviceWorker.ready.then(r=>r.update()).then(()=>true)')
        page.wait_for_function('navigator.serviceWorker.ready.then(r=>!!r.waiting)')
        page.close()
        page = context.new_page()
        page.goto(url)
        page.wait_for_function("caches.keys().then(keys=>keys.length===1 && keys.includes('cx-lounge-tracker-v47'))")
        assert page.title() == "Loungely"
        assert page.evaluate("navigator.serviceWorker.ready.then(r=>!r.waiting)")
        Handler.offline = True
        page.reload()
        assert page.title() == "Loungely", (page.title(),page.inner_text("body")[:150])
        assert 'Make yourself at home.' in page.inner_text('header')
        after = page.evaluate(snapshot)
        assert before.items() <= after.items()
        state = json.loads(after['cx-lounge-tracker-v2'])
        for key in ['visits','spends','customLounges']:
            assert len(state[key]) == len(data[key])
            assert data[key][0].items() <= state[key][0].items(), state[key]
        assert state['settings']['targetSpend'] == 321
        print(browser.browser_type.name,revision,'offline upgrade passed')
        context.close()
        server.shutdown()
        server.server_close()


with sync_playwright() as pw:
    for browser in [pw.chromium.launch(executable_path='/usr/bin/chromium'),pw.webkit.launch()]:
        for build in ['fb6a82d','22ca7be','26a2350','9fb9666']:
            upgrade(browser,build)
        browser.close()
