from playwright.sync_api import sync_playwright
import json, threading, tempfile, shutil
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from functools import partial

temporary=tempfile.TemporaryDirectory()
root=Path(temporary.name)
for pattern in ['*.js','*.html','*.css','*.json','*.png','lounges-sources.md']:
 for source in Path('.').glob(pattern):
  shutil.copy(source,root)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=temporary.name))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':375,'height':812})
 p.set_default_timeout(3000)
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.goto(url)
 p.evaluate('navigator.serviceWorker.ready')
 p.reload()
 def click(sel):p.locator(sel).first.click()
 def tab(name):click('.tab[data-tab="'+name+'"]')
 def act(name):click('[data-do="'+name+'"]:visible')
 def save():click('[data-sheet-save]')
 print(p.locator("body").inner_text()[:300],errors)
 act('log')
 click('#pick-lounge-btn')
 click('[data-pick]')
 save()
 assert not errors,errors
 tab('cost')
 act('new')
 for k,v in dict(program="Test",tier="Sample",start="2024-01-01",end="2030-12-31",target="250").items():p.fill('#'+k,v)
 save()
 act('addCost')
 p.fill('#spend-desc','Test')
 p.fill('#spend-amount','12000')
 save()
 assert 'HKD 12,000.00' in p.inner_text('#view-cost'),errors
 p.fill('#forecast','18')
 p.locator('#forecast').blur()
 assert '631.58' in p.inner_text('#view-cost')
 tab('passport')
 act('detail')
 act('favorite')
 tab('visits')
 click('[data-arg="Calendar"]')
 assert p.locator('.cal-day').count()>=28
 click('[data-arg="Timeline"]')
 tab('settings')
 p.select_option('#mode','Advanced')
 tab('cost')
 act('review')
 p.select_option('#method','Airline membership')
 p.select_option('#primary',index=1)
 save()
 assert not errors,errors
 tab('settings')
 p.select_option('#mode','Essential')
 p.select_option('#theme','Dark')
 p.emulate_media(reduced_motion='reduce')
 tab('cost')
 p.wait_for_timeout(2700)
 p.screenshot(path='/tmp/dark.png')
 tab('settings')
 p.select_option('#theme','Light')
 for w in [320,375,390,430,768,1280]:
  p.set_viewport_size({'width':w,'height':812})
  for t in ['visits','passport','cost','stats','settings']:
   tab(t)
   assert not errors,errors
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,t)
   if w==390:p.screenshot(path='/tmp/'+t+'.png')
 tab('stats')
 act('wrap')
 assert p.locator("canvas").evaluate("c=>c.width===1080&&c.height===1920")
 with p.expect_download() as png:click("#download")
 assert png.value.path().read_bytes()[:8]==bytes.fromhex("89504e470d0a1a0a")
 click('[data-sheet-close]')
 p.context.set_offline(True)
 p.reload()
 act('log')
 save()
 assert p.locator('[data-edit-visit]').count()==2
 click('[data-edit-visit]')
 p.fill('#visit-notes','Offline')
 save()
 p.reload()
 click('[data-edit-visit]')
 assert p.input_value('#visit-notes')=='Offline'
 click('#delete-visit')
 assert p.locator('[data-edit-visit]').count()==1
 assert not errors,errors
 print("Browser smoke passed")
 p.context.set_offline(False)
 tab("settings")
 p.on("dialog",lambda d:d.accept())
 def raw():return p.evaluate("localStorage.getItem('cx-lounge-tracker-v2')")
 original=raw()
 with p.expect_download() as exported:click('[data-action=export]')
 export=exported.value.path()
 assert json.loads(export.read_text())['data']==json.loads(original)
 p.set_input_files('#import-file','tests/legacy.json')
 p.wait_for_function("window.__cxLoungeTracker.getState().visits[0].id==='v1'")
 legacy=raw()
 p.set_input_files('#import-file',dict(name='bad.json',mimeType='application/json',buffer=b'{"version":42}'))
 p.get_by_text('That file',exact=False).wait_for()
 assert raw()==legacy
 p.set_input_files('#import-file',export)
 p.wait_for_function("window.__cxLoungeTracker.getState().cycles.length===1")
 assert json.loads(raw())==json.loads(original)
 tab('visits')
 act('log')
 click(".optional summary")
 assert p.evaluate("document.activeElement.closest('.sheet')!==null")
 p.fill('#visit-notes','Still open')
 worker=root/'sw.js'
 worker.write_text(worker.read_text().replace('"20"','"21"'))
 p.evaluate('navigator.serviceWorker.ready.then(reg=>reg.update()).then(()=>true)')
 p.wait_for_function('navigator.serviceWorker.ready.then(r=>!!r.waiting)')
 assert p.input_value('#visit-notes')=='Still open'
 assert not errors,errors
 p.close()
 p=b.new_page()
 p.goto(url)
 p.wait_for_function("caches.keys().then(keys=>keys.includes('cx-lounge-tracker-v21')&&!keys.includes('cx-lounge-tracker-v20'))",timeout=5000)
 p.evaluate("localStorage.setItem('cx-lounge-tracker-v1',JSON.stringify("+json.dumps(json.loads(Path('tests/legacy.json').read_text())['data'])+"));localStorage.removeItem('cx-lounge-tracker-v2')")
 p.reload()
 assert json.loads(raw())['visits'][0]['id']=='v1'
 assert p.evaluate("localStorage.getItem('cx-lounge-tracker-v1')") is not None
 p.reload()
 assert len(json.loads(raw())['visits'])==1
 tab("passport")
 act("custom")
 p.fill("#c-name","Example")
 p.fill("#c-airport","AAA")
 p.fill("#collection","Sample")
 save()
 p.select_option("#network","Personal · Sample")
 assert "Example" in p.inner_text("#view-passport")
 p.evaluate("localStorage.setItem('cx-lounge-tracker-v2','broken')")
 p.reload()
 assert "Unable to load data" in p.inner_text("body")
 assert raw()=="broken"
 print('Backups, migration and worker update passed')
