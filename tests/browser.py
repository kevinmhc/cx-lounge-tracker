from playwright.sync_api import sync_playwright
import os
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
 # WebKit's emulated offline mode can fail navigations before worker interception.
 offline=False
 def do_GET(self):
  if self.offline:
   self.connection.close()
   return
  super().do_GET()
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=temporary.name))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.webkit.launch() if os.environ.get('BROWSER')=='webkit' else pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':375,'height':812})
 p.set_default_timeout(5000)
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.goto(url)
 p.evaluate('navigator.serviceWorker.ready')
 assert p.is_visible('#intro') and p.locator('.sofa-mark').count()==1
 p.wait_for_timeout(600)
 p.screenshot(path='/tmp/tour-start.png')
 p.click('#intro-next')
 p.click('#intro-back')
 before_tour=p.evaluate("localStorage.getItem('cx-lounge-tracker-v2')")
 for label,tab_id in [('Visits','visits'),('Passport','passport'),('Cost','cost'),('Insights','stats')]:
  assert label in p.inner_text('#intro-copy')
  assert p.is_visible('#view-'+tab_id+' .tour-target')
  if tab_id!='stats':
   p.click('.tour-target')
   assert p.is_visible('.sheet') and not p.is_visible('#intro')
   p.click('[data-sheet-close]')
   assert p.is_visible('#intro')
  else:
   p.select_option('#year','all')
   assert p.input_value('#year')=='all'
   p.select_option('#year',index=1)
  p.click('#intro-next')
 assert not p.is_visible('#intro') and p.is_visible('#view-visits')
 assert before_tour==p.evaluate("localStorage.getItem('cx-lounge-tracker-v2')")
 p.click('.tab[data-tab=settings]')
 p.click('[data-do=tour]')
 p.click('.tab[data-tab=passport]')
 assert 'Passport' in p.inner_text('#intro-copy')
 p.keyboard.press('Escape')
 assert not p.is_visible('#intro')
 p.reload()
 assert not p.locator('#intro').count()
 original_state=p.evaluate("localStorage.getItem('cx-lounge-tracker-v2')")
 p.evaluate('''() => {
  const k='cx-lounge-tracker-v2',d=JSON.parse(localStorage.getItem(k));
  d.favorites=['lhr-business','lhr-first','sin-cx','hnd-cx'];
  localStorage.setItem(k,JSON.stringify(d));
 }''')
 p.reload()
 p.click('[data-do=log]')
 p.click('#pick-lounge-btn')
 for key,label in [('lhr-business','LHR • Business Class Lounge'),('lhr-first','LHR • First Class Lounge'),('sin-cx','SIN • Cathay Pacific Lounge'),('hnd-cx','HND • Cathay Pacific Lounge')]:
  assert p.locator('[data-pick="'+key+'"]').first.inner_text()==label
 p.fill('#lounge-q','Cathay Pacific Business Class Lounge LHR')
 p.click('[data-pick=lhr-business]')
 assert p.inner_text('#pick-lounge-btn')=='LHR • Business Class Lounge'
 p.evaluate("s=>localStorage.setItem('cx-lounge-tracker-v2',s)",original_state)
 p.reload()
 assert p.title()=='Loungely'
 assert p.locator('meta[name="apple-mobile-web-app-title"]').get_attribute('content')=='Loungely'
 manifest=json.loads((root/'manifest.json').read_text())
 assert manifest['name']==manifest['short_name']=='Loungely'
 assert manifest['scope']==manifest['start_url']=='./'
 def check_brand(selector):
  text=p.inner_text(selector)
  assert 'Loungely' in text and 'Make yourself at home.' in text
 check_brand('#view-visits header')
 def click(sel):p.locator(sel).first.click()
 def check_navigation():
  icons=p.locator('.tab-icon svg').evaluate_all('els=>els.map(e=>e.getBoundingClientRect().x+12)')
  gaps=[right-left for left,right in zip(icons,icons[1:])]
  assert len(icons)==5 and max(gaps)-min(gaps)<0.1,icons
  assert p.locator('.tab').evaluate_all('els=>els.every(e=>e.offsetWidth>=44 && e.offsetHeight>=44)')
 def tab(name):click('.tab[data-tab="'+name+'"]')
 def act(name):click('[data-do="'+name+'"]:visible')
 def save():click('[data-sheet-save]')
 print(p.locator("body").inner_text()[:300],errors)
 assert p.inner_text('.journey-total b')=='0'
 assert p.locator('.journey-sky').count()==1
 assert p.locator('[data-do=log]').bounding_box()['height']>=44
 act('log')
 assert p.is_visible('#visit-flight-num') and p.is_visible('#visit-flight-code')
 assert p.inner_text('.optional summary').strip()=='Notes & ratings'
 p.fill('#visit-flight-num','432')
 click('#pick-lounge-btn')
 click('[data-pick]')
 def expand_options():
  assert not p.locator('.optional').evaluate('e=>e.open')
  click('.optional summary')
 expand_options()
 cabins=['','First','Business','Premium Economy','Economy']
 assert p.locator('#cabin option').all_text_contents()==cabins
 rating_labels = ["Overall", "Food", "Ambience", "Shower"]
 assert p.locator(".rating legend").all_text_contents()==rating_labels
 def stars(name,n):
  return p.locator(f'input[name="rating-{name}"][value="{n}"]')
 for key,n in [('overall',4),('food',3),('ambience',5),('shower',2)]:
  stars(key,n).click()
 save()
 p.reload()
 p.set_viewport_size({'width':320,'height':812})
 click('[data-edit-visit]')
 assert p.is_visible('#visit-flight-num') and p.input_value('#visit-flight-num')=='432'
 expand_options()
 assert p.locator('.rating input').evaluate_all('els=>els.length===24 && els.every(e=>e.offsetWidth>=44 && e.offsetHeight>=44 && e.getBoundingClientRect().right<=innerWidth)')
 assert p.locator('.rating').first.evaluate('e=>[...e.querySelectorAll("svg")].filter(s=>getComputedStyle(s).fill!=="none").length')==4
 assert stars('overall',4).is_checked() and stars('shower',2).is_checked()
 stars('food',3).press('ArrowRight')
 stars('shower','').click()
 save()
 visit=p.evaluate("JSON.parse(localStorage.getItem('cx-lounge-tracker-v2')).visits[0]")
 assert [visit[k] for k in ['overall','food','ambience','shower']]==[4,4,5,None]

 p.set_viewport_size({'width':375,'height':812})
 assert not errors,errors
 tab('cost')
 act('new')
 assert not p.is_visible('#alliance') and not p.is_visible('#programme-choice')
 assert p.is_visible('#tier-choice') and p.input_value('#tier-choice')==''
 assert 'Cathay tier' in p.inner_text('.sheet')
 assert p.locator('#tier-choice option').count()==7
 click('[data-sheet-close]')
 tab('settings')
 p.select_option('#mode','Advanced')
 tab('cost')
 act('new')
 assert p.input_value('#programme-choice')=='Cathay'
 assert p.locator('#tier-choice option').all_text_contents()[1:-1]==['Green','Silver','Gold','Diamond','Diamond Exec','Diamond Plus']
 assert not p.locator('#cathay-tier-note').count()
 assert not p.is_visible('#from') and p.is_visible('#start')
 assert p.input_value('#alliance')==''
 p.select_option('#alliance','oneworld')
 assert p.input_value('#programme-choice')=='Cathay'
 assert p.locator('#programme-choice option').all_text_contents()[1:]==['Cathay','Qatar Airways Privilege Club']
 for alliance,name in [('Star Alliance','Singapore Airlines KrisFlyer'),('SkyTeam','Delta SkyMiles')]:
  p.select_option('#alliance',alliance)
  assert p.input_value('#programme-choice')=='' and not p.is_visible('#tier-choice')
  assert p.locator('#programme-choice option').all_text_contents()[1:]==[name]
  p.select_option('#programme-choice',name)
  assert p.is_visible('#tier-choice')
 p.select_option('#alliance','')
 p.select_option('#programme-choice','Cathay')
 exec_option=p.locator('#tier-choice option[value="Diamond Exec"]')
 p.fill('#start','2026-12-31')
 assert exec_option.evaluate("option=>option.disabled"),exec_option.evaluate("option=>option.outerHTML")
 p.fill('#start','2027-01-01')
 assert not exec_option.evaluate("option=>option.disabled")
 p.select_option('#tier-choice','Diamond Exec')
 p.fill('#start','2026-12-31')
 p.fill('#end','2027-12-31')
 save()
 assert p.is_visible('#tier-choice') and p.input_value('#tier-choice')=='Diamond Exec'
 p.fill('#start','2027-01-01')
 p.select_option('#tier-choice','Diamond')
 p.select_option('#programme-choice','Qatar Airways Privilege Club')
 assert p.locator('#cathay-tier-note').count()==0
 assert p.input_value('#tier-choice')==''
 assert p.locator('#tier-choice option').all_text_contents()[1:-1]==['Burgundy','Silver','Gold','Platinum']
 p.select_option('#tier-choice','custom')
 p.fill('#tier','Personal tier')
 p.select_option('#programme-choice','Cathay')
 assert p.input_value('#tier-choice')=='Diamond'
 p.select_option('#programme-choice','custom')
 assert p.input_value('#tier')==''
 p.fill('#program','Test')
 p.fill('#tier','Sample')
 p.fill('#start','2027-01-01')
 p.fill('#end','2026-12-31')
 save()
 assert p.evaluate("document.activeElement.id")=='end'
 p.fill('#end','2027-12-31')
 click('#earning-dates summary')
 p.fill('#from','2026-01-01')
 p.fill('#to','2025-12-31')
 save()
 assert p.evaluate("document.activeElement.id")=='to'
 p.fill('#to','2026-12-31')
 for k,v in dict(program="Test",tier="Sample",start="2024-01-01",end="2030-12-31",target="250").items():p.fill('#'+k,v)
 save()
 act('edit')
 assert p.is_visible('#from') and p.input_value('#to')=='2026-12-31'
 assert p.input_value('#program')=='Test' and p.input_value('#tier')=='Sample'
 p.select_option('#programme-choice','Cathay')
 p.select_option('#tier-choice','Silver')
 save()
 act('edit')
 assert p.input_value('#programme-choice')=='Cathay' and p.input_value('#tier-choice')=='Silver'
 p.select_option('#programme-choice','custom')
 p.fill('#program','Test')
 p.fill('#tier','Sample')
 save()
 tab('settings')
 p.select_option('#mode','Essential')
 tab('cost')
 act('edit')
 assert p.input_value('#program')=='Test' and p.input_value('#tier')=='Sample'
 assert not p.is_visible('#alliance')
 save()
 act('addCost')
 p.fill('#spend-desc','Test')
 p.fill('#spend-amount','12000')
 save()
 assert 'HKD 12,000.00' in p.inner_text('#view-cost'),errors
 act('addCost')
 p.fill('#spend-desc','Foreign')
 p.fill('#spend-amount','10')
 p.select_option('#spend-cur','USD')
 save()
 assert 'Awaiting conversion to HKD' in p.inner_text('#view-cost')
 assert 'incomplete' in p.inner_text('#view-cost')
 click('[data-edit-spend]:has-text("Foreign")')
 p.fill('#equivalent','75')
 save()
 assert 'HKD 12,075.00' in p.inner_text('#view-cost')
 click('[data-edit-spend]:has-text("Foreign")')
 assert p.input_value('#spend-amount')=='10'
 assert p.input_value('#spend-cur')=='USD'
 click('#delete-spend')
 assert p.inner_text('#view-cost h1')=='Lounge Cost'
 assert p.inner_text('.tab[data-tab=cost]').strip()=='Cost'
 assert 'HKD 12,000.00' in p.inner_text('.cost-average')
 assert p.inner_text('.cost-inputs .pair:last-child').strip().endswith('1')
 assert not p.locator('#cost-analysis').evaluate('el=>el.open')
 click('#cost-analysis summary')
 p.fill('#forecast','18')
 p.locator('#forecast').blur()
 assert '631.58' in p.inner_text('#view-cost')
 assert p.locator('#cost-analysis').evaluate('el=>el.open')
 click('#cost-analysis summary')
 tab('passport')
 click('.stamp[data-arg="jfk-t6"]')
 assert p.locator('.sheet .pair').filter(has_text='Status').locator('strong').inner_text()=='Open'
 assert p.locator('.sheet .pair').filter(has_text='Category').locator('strong').inner_text()=='Business'
 click('[data-sheet-close]')
 for key,label in [('bkk-cx','BKK'),('yvr-cx','YVR'),('sfo-cx','SFO'),('hkg-wing-first','Wing - First'),('hkg-pier-business','Pier - Business'),('lhr-first','LHR - First'),('lhr-business','LHR - Business')]:
  assert p.inner_text(f'.stamp[data-arg="{key}"] .stamp-label')==label
 assert p.locator('.stamp.ink').count()==1 and p.locator('.stamp:not(.ink)').count()>0
 click('[data-arg="Visited"]')
 assert p.inner_text('.stamp-label')=='Wing - First'
 click('[data-arg="All"]')
 act('detail')
 assert p.locator(".sheet .pair").filter(has_text="Status").locator("strong").inner_text()=="Open"
 assert p.locator(".sheet .pair span").all_text_contents()[-4:]==rating_labels
 assert p.locator('.sheet .pair strong').all_text_contents()[-4:]==['4.0 / 5','4.0 / 5','5.0 / 5','—']
 act('favorite')
 tab('visits')
 assert p.inner_text('.journey-total b')=='1'
 assert p.locator('.journey-reach b').all_inner_texts()==['1','1']
 assert p.locator('[data-edit-visit] time').get_attribute('datetime')==visit['date']
 assert 'HKG' in p.inner_text('[data-edit-visit]') and 'First' in p.inner_text('[data-edit-visit]')
 summary=p.inner_text('.journey')
 click('[data-arg="Calendar"]')
 assert p.inner_text('.journey')==summary
 assert p.locator('.cal-day').count()>=28
 def whole_month():
  assert not p.locator('.cal-day.is-selected').count()
  assert p.inner_text('.detail-title')==p.inner_text('.cal-title')
  assert 'CX432' in p.inner_text('.visits-detail')
 whole_month()
 click('.cal-day.is-today')
 assert p.locator('.cal-day.is-selected').count()==1
 click('[data-arg="Timeline"]')
 click('[data-arg="Calendar"]')
 whole_month()
 p.reload()
 whole_month()
 click('[data-arg="Timeline"]')
 tab('settings')
 p.select_option('#mode','Advanced')
 tab('cost')
 click('#access-review summary')
 act('review')
 expand_options()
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
 def audit():
  if not os.getenv('AXE_PATH'):return
  p.add_script_tag(path=os.environ['AXE_PATH'])
  violations=[]
  def check(name):
   result=p.evaluate("""async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
   if result:violations.append((theme,name,result))
  for theme in ['Light','Dark']:
   tab('settings')
   p.select_option('#theme',theme)
   for t in ['visits','passport','cost','stats','settings']:
    tab(t)
    check(t)
   tab('visits')
   click('[data-arg="Calendar"]')
   check('calendar')
   act('log')
   click('.optional summary')
   check('log')
   click('#pick-lounge-btn')
   check('picker')
   click('.sheet:last-child [data-sheet-close]')
   click('[data-sheet-close]')
   click('[data-arg="Timeline"]')
  assert not violations,violations
  print('Automated accessibility scans passed')
 audit()

 tab('settings')
 p.select_option('#theme','Light')
 for w in [320,375,390,430,768,1280]:
  p.set_viewport_size({'width':w,'height':812})
  check_navigation()
  for t in ['visits','passport','cost','stats','settings']:
   tab(t)
   assert not errors,errors
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,t)
   if w==390:p.screenshot(path='/tmp/'+t+'.png')
 tab('settings')
 click('[data-set-lang="zh-Hant"]')
 check_brand('#view-settings')
 p.evaluate("localStorage.removeItem('loungely-tour-v2.1')")
 p.reload()
 assert '到訪' in p.inner_text('#intro-copy')
 assert p.locator('#intro-copy section').evaluate('el=>getComputedStyle(el).animationName')=='none'
 tab('stats')
 assert p.inner_text('#intro-copy strong')=='4 / 4 · 回顧'
 assert p.inner_text('#view-stats h1')=='回顧'
 p.click('#intro-skip')
 p.reload()
 assert not p.locator('#intro').count()
 tab("cost")
 act("new")
 assert not p.is_visible("#alliance")
 assert "會籍有效期" in p.inner_text(".sheet")
 assert "國泰會籍級別" in p.inner_text(".sheet")
 assert p.locator("#tier-choice option").all_text_contents()[1:]==["綠卡","銀卡","金卡","鑽石卡","鑽石行政卡","鑽石尊尚卡"]
 click("[data-sheet-close]")
 tab("settings")
 assert p.title()=='Loungely'
 for w in [320,375,390,430,768,1280]:
  p.set_viewport_size({'width':w,'height':812})
  check_navigation()
  for t,title in zip(['visits','passport','cost','stats','settings'],['年度旅程','貴賓室護照','每次到訪平均成本','年度貴賓室回顧','記錄模式']):
   tab(t)
   assert title in p.inner_text('#view-'+t),(t,p.inner_text('#view-'+t),errors)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,t)
   if w==390:p.screenshot(path='/tmp/zh-'+t+'.png')
 tab('stats')
 act('wrap')
 assert 'Loungely · Make yourself at home.' in p.locator('canvas').get_attribute('aria-label')
 assert '年度貴賓室回顧' in p.locator('canvas').get_attribute('aria-label')
 assert p.locator('canvas').evaluate("c=>c.getContext('2d').font.includes('PingFang TC')")
 click('[data-sheet-close]')
 tab("passport")
 act("detail")
 assert p.locator(".sheet .pair strong").nth(2).inner_text()=="開放中"
 assert p.locator(".sheet .pair span").all_text_contents()[-4:]==["整體體驗","餐飲","環境","淋浴設施"]
 click("[data-sheet-close]")
 tab('visits')
 act('log')
 click('.optional summary')
 assert '整體體驗' in p.inner_text('.sheet')
 p.keyboard.press('Escape')
 assert p.locator('.sheet').count()==0
 tab('settings')
 click('[data-set-lang="en"]')
 tab('stats')
 act('wrap')
 assert 'Loungely · Make yourself at home.' in p.locator('canvas').get_attribute('aria-label')
 assert p.locator("canvas").evaluate("c=>c.width===1080&&c.height===1920")
 def preview():return p.locator('canvas').get_attribute('aria-label')
 assert p.locator("canvas").evaluate("c=>c.getContext('2d').font.includes('Helvetica Neue')")
 assert not p.is_checked('#finance') and 'HKD' not in preview() and 'Status runner' not in preview()
 assert 'HKG · Wing First' in preview()
 p.locator('canvas').evaluate("c=>c.baseline=c.toDataURL()")
 p.check('#finance')
 assert 'HKD 12,000.00' in preview()
 p.uncheck('#finance')
 assert 'HKD' not in preview()
 assert p.locator('canvas').evaluate("c=>c.toDataURL()===c.baseline")
 p.uncheck('#personal')
 assert 'Wing' not in preview() and 'HKG' not in preview() and 'Most visited' not in preview() and 'HKD' not in preview()
 assert p.locator('canvas').evaluate("c=>c.toDataURL()!==c.baseline")
 with p.expect_download() as png:click("#download")
 assert png.value.path().read_bytes()[:8]==bytes.fromhex("89504e470d0a1a0a")
 click('[data-sheet-close]')
 assert p.evaluate("!!navigator.serviceWorker.controller")
 Quiet.offline=True
 if b.browser_type.name=='chromium':p.context.set_offline(True)
 p.reload()
 act('log')
 save()
 assert p.locator('[data-edit-visit]').count()==2
 click('[data-edit-visit]')
 expand_options()
 p.fill('#visit-notes','Offline')
 save()
 p.reload()
 click('[data-edit-visit]')
 expand_options()
 assert p.input_value('#visit-notes')=='Offline'
 click('#delete-visit')
 assert p.locator('[data-edit-visit]').count()==1
 assert not errors,errors
 print("Browser smoke passed")
 Quiet.offline=False
 if b.browser_type.name=='chromium':p.context.set_offline(False)
 tab("settings")
 p.on("dialog",lambda d:d.accept())
 def raw():return p.evaluate("localStorage.getItem('cx-lounge-tracker-v2')")
 original=raw()
 with p.expect_download() as exported:click('[data-action=export]')
 export=exported.value.path()
 assert json.loads(export.read_text())['data']==json.loads(original)
 p.set_input_files('#import-file','tests/legacy.json')
 p.select_option('#restore-mode','replace')
 save()
 p.wait_for_function("window.__cxLoungeTracker.getState().visits[0].id==='v1'")
 legacy=raw()
 p.set_input_files('#import-file',dict(name='bad.json',mimeType='application/json',buffer=b'{"version":42}'))
 p.get_by_text('That file',exact=False).wait_for()
 assert raw()==legacy
 p.set_input_files('#import-file',export)
 p.select_option('#restore-mode','replace')
 save()
 p.wait_for_function("window.__cxLoungeTracker.getState().cycles.length===1")
 assert json.loads(raw())==json.loads(original)
 tab('visits')
 act('log')
 click(".optional summary")
 assert p.evaluate("document.activeElement.closest('.sheet')!==null")
 p.fill('#visit-notes','Still open')
 worker=root/'sw.js'
 worker.write_text(worker.read_text().replace('"47"','"48"'))
 p.evaluate('navigator.serviceWorker.ready.then(reg=>reg.update()).then(()=>true)')
 p.wait_for_function('navigator.serviceWorker.ready.then(r=>!!r.waiting)')
 assert p.input_value('#visit-notes')=='Still open'
 assert not errors,errors
 p.close()
 p=b.new_page()
 p.set_default_timeout(5000)
 p.goto(url)
 p.wait_for_function("caches.keys().then(keys=>keys.includes('cx-lounge-tracker-v48')&&!keys.includes('cx-lounge-tracker-v47'))",timeout=5000)
 p.evaluate("localStorage.setItem('cx-lounge-tracker-v1',JSON.stringify("+json.dumps(json.loads(Path('tests/legacy.json').read_text())['data'])+"));localStorage.removeItem('cx-lounge-tracker-v2')")
 p.reload()
 assert json.loads(raw())['visits'][0]['id']=='v1'
 assert p.evaluate("localStorage.getItem('cx-lounge-tracker-v1')") is not None
 p.reload()
 assert len(json.loads(raw())['visits'])==1
 for old in ['Transit','Other']:
  p.evaluate("""value=>{
   const k='cx-lounge-tracker-v2', d=JSON.parse(localStorage.getItem(k))
   d.visits[0].cabin=value
   localStorage.setItem(k, JSON.stringify(d))
  }""",old)
  p.reload()
  click('[data-edit-visit]')
  assert not p.locator('.optional').evaluate('e=>e.open')
  save()
  assert json.loads(raw())['visits'][0]['cabin']==old
  click('[data-edit-visit]')
  expand_options()
  assert p.locator('#cabin option').all_text_contents()==cabins
  assert old in p.inner_text('#legacy-cabin')
  p.select_option('#cabin','Economy')
  assert not p.is_visible('#legacy-cabin')
  save()
  assert json.loads(raw())['visits'][0]['cabin']=='Economy'
 tab("passport")
 act("custom")
 p.fill("#c-name","Example")
 p.fill("#c-airport","AAA")
 p.fill("#collection","Sample")
 save()
 picker=p.locator("#view-passport #network").element_handle()
 for choice in ["Personal · Sample","Cathay","Personal","Cathay"]:
  picker.select_option(choice)
  assert picker.evaluate("el=>el.isConnected") and picker.input_value()==choice
  assert json.loads(raw())['settings']['network']==choice
  assert p.locator("#view-passport .hint").count()==1
  if choice=="Cathay": assert p.locator(".stamp-label").count()>1
 airport_picker=p.locator("#airport").element_handle()
 airport_picker.select_option("HKG")
 assert airport_picker.evaluate("el=>el.isConnected") and airport_picker.input_value()=="HKG"
 picker.select_option("Personal · Sample")
 assert p.input_value("#airport")==""
 assert p.inner_text(".stamp-label")=="AAA"
 act("detail")
 assert "Example" in p.inner_text(".sheet")
 click('[data-sheet-close]')
 p.evaluate("localStorage.setItem('cx-lounge-tracker-v2','broken')")
 p.reload()
 assert "Unable to load data" in p.inner_text("body")
 assert raw()=="broken"
 print('Backups, migration and worker update passed')
