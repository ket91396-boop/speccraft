#!/usr/bin/env python3
"""
原型验收工具（无头 Chrome）。依赖：macOS 的 Google Chrome、Python3（只用标准库）。

用法：
  python3 verify.py shot  场景.json            # 逐个场景执行 JS，打印 JS 报错并截图到 /tmp/verify/s_<名字>.png
  python3 verify.py miss  步骤.js              # 圆点丢失检查：每步后对比"页面锚点"与"实际显示的圆点"
  python3 verify.py nav                        # 落点到达检查：逐个批注执行"到达 + 选中"，要求 0 失败
  python3 verify.py chart                      # 图表悬浮检查：每个图表悬浮首/中/尾，提示框中心必须落在图表内

可选环境变量：
  PROTO_HTML   原型 HTML 路径（默认 ../../原型/日志管理系统-高保真原型.html）
  CHROME       Chrome 可执行文件（默认 macOS 路径）

注意：
  - 无头浏览器自带 "TypeError: Permissions check failed"，可忽略。
  - 截图在无头环境里可能停在动画起点：浮层动画必须写终点状态（见 00-全局规则 第 6 节）。
  - 沙箱环境需要 --no-sandbox。
"""
import sys, os, json, re, subprocess, html as H

HERE = os.path.dirname(os.path.abspath(__file__))
HTML_PATH = os.environ.get('PROTO_HTML') or os.path.normpath(os.path.join(HERE, '../../原型/日志管理系统-高保真原型.html'))
CHROME = os.environ.get('CHROME') or '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
OUT = '/tmp/verify'; os.makedirs(OUT, exist_ok=True)
BASE = "FEATS = FEATS_DATA; buildNav(); draw(); startAnnotation();"
HOOK = ("<script>window.__errs=[];window.addEventListener('error',function(e){window.__errs.push(e.message+' @'+e.lineno)});"
        "window.addEventListener('unhandledrejection',function(e){window.__errs.push('P:'+e.reason)});</script>")
# 无头环境里 requestAnimationFrame 可能不触发，统一用 setTimeout 代替
RAF = ("<script>window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},16)};"
       "window.cancelAnimationFrame=function(i){clearTimeout(i)};</script>")


def load():
    s = open(HTML_PATH, encoding='utf8').read()
    if BASE not in s:
        sys.exit('找不到启动语句，原型启动代码被改动了：' + BASE)
    return s.replace('<body>', '<body>' + RAF + HOOK, 1)


def run(page, budget=90000, shot=None):
    f = os.path.join(OUT, 'page.html'); open(f, 'w', encoding='utf8').write(page)
    args = [CHROME, '--headless=new', '--no-sandbox', '--disable-gpu', '--user-data-dir=/tmp/verify_profile',
            '--window-size=1440,900', f'--virtual-time-budget={budget}']
    dom = subprocess.run(args + ['--dump-dom', 'file://' + f], capture_output=True, text=True).stdout
    if shot:
        if os.path.exists(shot): os.remove(shot)
        subprocess.run(args + ['--hide-scrollbars', '--screenshot=' + shot, 'file://' + f], capture_output=True)
    return dom


def title_of(dom, prefix):
    m = re.search(r'<title>' + prefix + r'(.*?)</title>', dom, re.S)
    return json.loads(H.unescape(m.group(1))) if m else None


def cmd_shot(path):
    html = load()
    for name, js in json.load(open(path, encoding='utf8')).items():
        code = ("setTimeout(()=>{try{" + js + "}catch(e){window.__errs.push('SCEN:'+e.message)}},120);"
                "setTimeout(()=>{document.title='ERRS:'+JSON.stringify(window.__errs)},3500);")
        dom = run(html.replace(BASE, BASE + code), 12000, os.path.join(OUT, f's_{name}.png'))
        m = re.search(r'<title>([^<]*)</title>', dom)
        print(name, H.unescape(m.group(1)) if m else 'NO TITLE')


MISS_JS = r"""(async()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const L=[];
const R=()=>document.getElementById('__axhub_annotation_host__').shadowRoot;
const miss=tag=>{try{const shown=new Set([...R().querySelectorAll('button[data-axhub-annotation-marker]')].filter(b=>b.style.display!=='none').map(b=>b.getAttribute('data-axhub-annotation-node-id')));
const lay=document.querySelector('.drawer.on.show.is-top, .modal-wrap.on.show .modal, .bigscreen.on');const out=[];
document.querySelectorAll('[data-annotation-id]').forEach(e=>{const id=e.getAttribute('data-annotation-id');const c=e.getBoundingClientRect();if(c.width<=0||c.height<=0)return;if(lay&&!lay.contains(e))return;if(!shown.has(id))out.push(id+'@'+Math.round(c.x)+','+Math.round(c.y))});
L.push(tag+' 缺圆点:'+JSON.stringify(out))}catch(e){L.push(tag+' ERR '+e.message)}};
const step=async(tag,fn,w)=>{try{await fn()}catch(e){L.push(tag+' THROW '+e.message)}await sleep(w||900);miss(tag)};
await sleep(800);__STEPS__
document.title='RES:'+JSON.stringify(L.concat(window.__errs))})();"""

# 步骤文件里可用：step('说明', ()=>函数, 等待毫秒)；goto(模块,标签)；goToAnnotation(id)；ACT[...]；UI；rerender() 等原型全局对象
DEFAULT_MISS_STEPS = """
await step('进入采集页',()=>goto('collect','task'));
await step('切标签页',()=>ACT['tab']({dataset:{a:'collectors'}}),1200);
await step('再切标签页',()=>ACT['tab']({dataset:{a:'rules'}}),1200);
await step('开弹窗',()=>ACT['tpl.open'](document.body),900);
await step('关弹窗',()=>closeModal(),1000);
await step('驾驶舱点星标',()=>{goto('cockpit','overview');setTimeout(()=>{const b=document.querySelector('[data-act="sys.star"]');b&&b.click()},300)},1200);
await step('切知识类型',()=>{goto('knowledge','list');setTimeout(()=>{const b=document.querySelector('[data-act="kn.type"]');b&&b.click()},300)},1200);
await step('权限切角色',()=>{UI.pmSub='op';goto('admin','perm');setTimeout(()=>{const b=document.querySelectorAll('[data-act="pm.role"]')[2];b&&b.click()},300)},1200);
"""


def cmd_miss(path=None):
    steps = open(path, encoding='utf8').read() if path else DEFAULT_MISS_STEPS
    dom = run(load().replace(BASE, BASE + "setTimeout(()=>{" + MISS_JS.replace('__STEPS__', steps) + "},200);"), 90000)
    res = title_of(dom, 'RES:')
    if res is None: sys.exit('没有拿到结果，脚本可能中途出错')
    bad = [x for x in res if '缺圆点:[]' not in x and '缺圆点' in x]
    for x in res: print(x)
    print('\n结论：', '圆点无丢失 ✅' if not bad else f'有 {len(bad)} 步丢圆点 ❌')
    sys.exit(1 if bad else 0)


def cmd_nav():
    html = load()
    ids = ("(()=>{const out=[];ANN.forEach(a=>out.push(a.id));"
           "['logvol','altstat','modes','rules','alerts','alist','newmode'].forEach(p=>{out.push('du.'+p);['db','mw','it'].forEach(k=>out.push('kb'+k+'.'+p))});"
           "['db','mw','it'].forEach(k=>{out.push('kb.'+k+'.auth');out.push('kb.'+k+'.list')});return [...new Set(out)]})()")
    total_fail, total = [], 0
    # 分批，避免单页超时
    for lo in range(0, 400, 70):
        js = ("(async()=>{const all=" + ids + ";const ids=all.slice(%d,%d);const res={};"
              "for(const id of ids){let ok=false,sel=false,err='';try{ok=await goToAnnotation(id)}catch(e){err=e.message}"
              "try{await new Promise(r=>setTimeout(r,60));window.__viewer.refresh();await new Promise(r=>setTimeout(r,200));sel=window.__viewer.selectTarget(id)}catch(e){err+=' sel:'+e.message}"
              "res[id]=[ok,sel,err];closeAllOverlays();await new Promise(r=>setTimeout(r,60))}"
              "document.title='NAV:'+JSON.stringify({res,errs:window.__errs})})();") % (lo, lo + 70)
        dom = run(html.replace(BASE, BASE + "setTimeout(()=>{" + js + "},300);"), 150000)
        d = title_of(dom, 'NAV:')
        if d is None: sys.exit(f'第 {lo} 批没有结果')
        if not d['res']: break
        total += len(d['res'])
        total_fail += [k for k, v in d['res'].items() if not (v[0] and v[1])]
    print('落点总数', total, '失败', len(total_fail), total_fail)
    sys.exit(1 if total_fail else 0)


CHART_STEPS = r"""
const targets=['ov.timeline','du.logvol','kbdb.logvol','kbmw.logvol','kbit.logvol','op.trend','sd.timeline','od.logsum','mon.drawer','mt.drawer','md.drawer','ma4.chart'];
for(const id of targets){
  await step('图表 '+id,async()=>{
    closeAllOverlays(); await sleep(450);            // 先清场：上一个抽屉关闭动画约 0.28s，不清会量到上一个图表
    await goToAnnotation(id); await sleep(800);      // 抽屉入场动画停稳后再量
    const anchor=document.querySelector('[data-annotation-id="'+id+'"]');
    const scope=(anchor&&anchor.closest('.drawer,.modal'))||document.querySelector('#view');
    const out=[];
    [...scope.querySelectorAll('.bc')].forEach(bc=>{const cells=bc.querySelectorAll('.bc-c');
      [0,Math.floor(cells.length/2),cells.length-1].forEach(k=>{const c=cells[k];if(!c)return;
        c.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}));
        const t=document.getElementById('tip'),r=t.getBoundingClientRect(),b=bc.getBoundingClientRect();
        const cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2;
        const inside=cx>=b.left&&cx<=b.right&&cy>=b.top&&cy<=b.bottom&&r.right<=b.right+2&&r.left>=b.left-2;
        const hasTitle=/·|<b>/.test(t.innerHTML);
        out.push((inside?'IN':'OUT')+(hasTitle?'':'/NOTITLE')+'['+k+']')})});
    window.__errs.push(id+' '+(out.join(',')||'未找到图表'));
    document.getElementById('tip').style.display='none'},400);
}
"""


def cmd_chart():
    dom = run(load().replace(BASE, BASE + "setTimeout(()=>{" + MISS_JS.replace('__STEPS__', CHART_STEPS) + "},200);"), 150000)
    res = title_of(dom, 'RES:')
    if res is None: sys.exit('没有拿到结果')
    lines = [x for x in res if x.startswith(('ov.', 'du.', 'kb', 'op.', 'sd.', 'od.', 'mon.', 'mt.', 'md.', 'ma4.'))]
    bad = [x for x in lines if 'OUT' in x or 'NOTITLE' in x]
    for x in lines: print(x)
    print('\n结论：', '所有图表悬浮都在图表内且带标题 ✅' if not bad else f'{len(bad)} 个图表有问题 ❌')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    if len(sys.argv) < 2: print(__doc__); sys.exit(0)
    c = sys.argv[1]
    if c == 'shot' and len(sys.argv) > 2: cmd_shot(sys.argv[2])
    elif c == 'miss': cmd_miss(sys.argv[2] if len(sys.argv) > 2 else None)
    elif c == 'nav': cmd_nav()
    elif c == 'chart': cmd_chart()
    else: print(__doc__)
