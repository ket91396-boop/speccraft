#!/usr/bin/env python3
"""
风格组件同步工具：以「_base/components.base.css」为唯一组件基座，生成 3 套正式风格的 components.css。

为什么需要它：
  基座里保留了部分原始色值（#fff、#FAFBFC、青绿渐变按钮……），直接复制给各风格会"串色"。
  本工具把这些写死值替换成变量（var(--surface) / var(--hover) / var(--btn-primary-bg) ……），
  让所有风格共用同一套类名和组件结构，差异只放在两处：
    1. 各风格自己的 tokens.css（全部变量）
    2. 各风格 components.css 末尾「风格专属覆盖」标记之后的内容（本工具会原样保留）

用法（在任意目录执行）：
  python3 sync_components.py          # 重新生成所有正式风格的 components.css
  python3 sync_components.py --check  # 只检查：变量是否都在 tokens.css 里定义、是否残留旧母版色

什么时候跑：改了 _base/components.base.css 之后跑一次，所有正式风格自动同步。
_base/components.base.css 本身不会被修改。
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
STYLES = os.path.dirname(HERE)
BASE_CSS = os.path.join(STYLES, '_base', 'components.base.css')
MARK = '/* ================= 风格专属覆盖（本标记以下由各风格自行维护，sync_components.py 会原样保留） ================= */'

# —— 写死值 → 变量。按顺序替换，先长后短、先具体后笼统 ——
RULES = [
    # 主按钮 / 品牌
    ('linear-gradient(180deg,#17AE9C,#0C8E7F);border-color:#0B8577', 'var(--btn-primary-bg);border-color:var(--btn-primary-line)'),
    ('linear-gradient(180deg,#14A594,#0A8173);border-color:#0A7A6D', 'var(--btn-primary-bg-h);border-color:var(--brand-d)'),
    ('rgba(10,120,105,.35)', 'var(--btn-primary-sh)'),
    ('#22D3B6,#0E9F8E', 'var(--brand-2),var(--brand)'),
    ('rgba(14,159,142,.15)', 'var(--brand-ring)'),
    ('rgba(14,159,142,.14)', 'var(--brand-ring)'),
    ('rgba(14,159,142,.18)', 'var(--brand-ring)'),
    ('rgba(11,124,147,.28)', 'var(--brand-ring)'),
    ('#D6F0EC', 'var(--bg-glow-1)'), ('#E0E6F8', 'var(--bg-glow-2)'),
    ('#BFE8E1', 'var(--brand-sel)'), ('#CFF1E4', 'var(--brand-bg)'),
    ('#CDE9E4', 'var(--ai-line)'), ('#F2FBF9', 'var(--ai-a)'), ('#F6F8FF', 'var(--ai-b)'),
    ('#EAF8F5', 'var(--ai-a)'), ('#F4F7FF', 'var(--ai-b)'),
    ('#7FE3C5', 'var(--brand-on-dark)'),
    ('.sel-text ::selection{background:#2D7F72', '.sel-text ::selection{background:var(--brand-d)'),
    ('rgba(46,196,170,.28)', 'var(--brand-ring)'),
    ('solid #2EC4AA', 'solid var(--brand-2)'),
    # 数字大屏
    ('#0B3B4F', 'var(--bs-glow-1)'), ('#1B2A5C', 'var(--bs-glow-2)'), ('#07131D', 'var(--bs-bg)'),
    ('linear-gradient(90deg,#7FF0DD,#8EB8FF)', 'linear-gradient(90deg,var(--bs-title-1),var(--bs-title-2))'),
    ('rgba(127,240,221,.18)', 'var(--bs-line)'), ('rgba(127,240,221,.14)', 'var(--bs-line)'),
    ('#2EC4AA55', 'var(--bs-orb)'), ('rgba(46,196,170,.5)', 'var(--bs-glow-text)'), ('#BFE7DF', 'var(--bs-h3)'),
    # 状态色的深字 / 描边 / 浅底
    ('#A66B00', 'var(--warn-ink)'), ('#B87600', 'var(--warn-ink)'), ('#B26A00', 'var(--warn-ink)'), ('#8A5A00', 'var(--warn-ink)'),
    ('#8C1D14', 'var(--error-ink)'), ('#A9453B', 'var(--error-ink)'), ('#A8231A', 'var(--error-ink)'),
    ('#F2C6C1', 'var(--error-line)'), ('#EBA9A2', 'var(--error-line)'), ('#F2B8B2', 'var(--error-line)'),
    ('#F2D58A', 'var(--warn-line)'), ('#A9DEC4', 'var(--ok-line)'),
    ('#FFEFEC', 'var(--incident-a)'), ('#FFF8F6', 'var(--incident-b)'), ('#F7D2CC', 'var(--incident-line)'),
    ('#FDE4E1', 'var(--error-bg)'), ('#C42B1E', 'var(--error)'), ('#FDECEA', 'var(--error-bg)'), ('#B3261E', 'var(--error)'),
    ('#FFF4DB', 'var(--warn-bg)'), ('#E09400', 'var(--warn)'),
    ('#E1F5EB', 'var(--ok-bg)'), ('#0B7A47', 'var(--ok)'),
    ('#FFE58F', 'var(--mark)'),
    # 中性色：面板 / 填充 / 悬停 / 描边 / 文字
    ('background:#fff', 'background:var(--surface)'), ('linear-gradient(#fff,', 'linear-gradient(var(--surface),'),
    ('0 0 0 2px #fff', '0 0 0 2px var(--surface)'), ('0 0 0 3px #fff', '0 0 0 3px var(--surface)'),
    ('#FAFBFC', 'var(--surface-2)'),
    ('#F0F4F7', 'var(--hover)'), ('#F5F8FA', 'var(--hover)'), ('#F5F9FA', 'var(--hover)'), ('#F8FAFC', 'var(--hover)'), ('#F1F5F9', 'var(--hover)'),
    ('#EEF1F5', 'var(--fill)'), ('#EBEFF3', 'var(--fill)'), ('#EFF2F5', 'var(--fill)'), ('#EEF2F5', 'var(--fill)'),
    ('#F0F3F6', 'var(--fill)'), ('#F3F6F9', 'var(--fill)'), ('#E9EDF1', 'var(--fill)'), ('#EDF1F5', 'var(--fill)'),
    ('#E3E8EE', 'var(--line)'),
    ('#C9D2DB', 'var(--line-h)'), ('#CBD3DC', 'var(--line-h)'), ('#C0CAD4', 'var(--line-h)'), ('#B6C1CC', 'var(--line-h)'),
    ('#B3BEC9', 'var(--line-h)'), ('#C5CDD7', 'var(--line-h)'), ('rgba(16,28,40,.16)', 'var(--line-h)'),
    ('#9AA6B3', 'var(--ink-4)'), ('#A5B0BC', 'var(--ink-4)'), ('#B5BFCA', 'var(--ink-4)'), ('#7D8B99', 'var(--ink-4)'), ('#8896A5', 'var(--ink-3)'),
    ('#27323D', 'var(--ink)'), ('#0F172A', 'var(--ink)'), ('#334155', 'var(--ink)'), ('#475569', 'var(--ink-2)'), ('#64748B', 'var(--ink-2)'),
    ('#101C28', 'var(--tip-bg)'),
    ('rgba(255,255,255,.86)', 'var(--glass)'), ('rgba(255,255,255,.66)', 'var(--glass-2)'),
    ('background:rgba(16,28,40,.05)', 'background:var(--tint)'),
    ('background:rgba(16,28,40,.07)', 'background:var(--tint-2)'), ('background:rgba(16,28,40,.08)', 'background:var(--tint-2)'),
    ('solid rgba(16,28,40,.06)', 'solid var(--line-soft)'), ('solid rgba(16,28,40,.07)', 'solid var(--line-soft)'), ('solid rgba(16,28,40,.08)', 'solid var(--line-soft)'),
    ('rgba(14,26,38,.30)', 'var(--scrim)'), ('rgba(14,26,38,.34)', 'var(--scrim)'),
]
# 生成后不允许残留的青绿专属值
FORBIDDEN = ['#0E9F8E', '#17AE9C', '#14A594', '#0C8E7F', '#BFE8E1', '#D6F0EC', '#22D3B6', '14,159,142', '#0A7A6D']


def tokenize(css):
    for a, b in RULES:
        css = re.sub(re.escape(a) + r'(?![0-9A-Fa-f])', lambda m: b, css, flags=re.I)
    return css


def master_body():
    src = open(BASE_CSS, encoding='utf8').read()
    body = src.split('============================================================ */', 1)[1].lstrip('\r\n')
    return tokenize(body)


def header(name):
    return ('/* ============================================================\n'
            f'   风格：{name} · 组件样式 components.css\n'
            '   依赖：同目录 tokens.css 必须先加载。\n'
            '   结构：上半部分由 _工具/sync_components.py 从「_base/components.base.css」唯一基座自动生成（写死色已替换为变量），\n'
            '         类名与基座完全一致，原型换风格只需换这两份 css；\n'
            '         下半部分「风格专属覆盖」是本风格独有的差异，手工维护。\n'
            '   不要直接改上半部分：改 _base/components.base.css 后重新运行 sync_components.py。\n'
            '   ============================================================ */\n')


def targets():
    for d in sorted(os.listdir(STYLES)):
        p = os.path.join(STYLES, d)
        if d.startswith(('_', '.')) or not os.path.isdir(p):
            continue
        if os.path.exists(os.path.join(p, 'tokens.css')):
            yield d, p


def check(name, path, css):
    tokens = open(os.path.join(path, 'tokens.css'), encoding='utf8').read()
    defined = set(re.findall(r'(--[\w-]+)\s*:', tokens)) | set(re.findall(r'(--[\w-]+)\s*:', css))
    used = set(re.findall(r'var\((--[\w-]+)', css))
    # 组件里以 var(--x, 默认值) 形式或由原型内联传入的局部变量
    local = {'--c', '--p', '--tb', '--tc', '--cols'}
    missing = sorted(used - defined - local)
    bad = [f for f in FORBIDDEN if f.lower() in css.split(MARK)[0].lower()]
    ok = not missing and not bad
    print(f"[{'OK ' if ok else 'ERR'}] {name}: 使用变量 {len(used)} 个" +
          (f"，未定义 {missing}" if missing else '') + (f"，残留青绿值 {bad}" if bad else ''))
    return ok


def main():
    only_check = '--check' in sys.argv
    body = master_body()
    all_ok = True
    for name, path in targets():
        f = os.path.join(path, 'components.css')
        tail = ''
        if os.path.exists(f):
            old = open(f, encoding='utf8').read()
            if MARK in old:
                tail = old.split(MARK, 1)[1]
        css = header(name) + body.rstrip() + '\n\n' + MARK + (tail if tail else '\n')
        if not only_check:
            open(f, 'w', encoding='utf8').write(css)
        else:
            css = open(f, encoding='utf8').read() if os.path.exists(f) else css
        all_ok &= check(name, path, css)
    sys.exit(0 if all_ok else 1)


if __name__ == '__main__':
    main()
