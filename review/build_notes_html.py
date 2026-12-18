#!/usr/bin/env python3
"""
把 review/Study-Notes.md 轉成好讀的 HTML：review/Study-Notes.html

用法：
  python3 review/build_notes_html.py

- 只用標準函式庫，支援 Study-Notes.md 用到的 Markdown 子集：
  標題、段落、清單、表格、程式碼區塊、引言、分隔線、`code`、**粗體**、[連結](url)。
- Study-Notes.md 是手動維護的；改完後重新執行本腳本即可同步 HTML。
- 產生的 HTML 放在 review/ 底下，例題連結（../xxx.py）可以直接點開解答檔。
"""
import html, os, re
from datetime import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "Study-Notes.md")
OUT = os.path.join(HERE, "Study-Notes.html")

# ---------- inline ----------
def inline(text):
    parts = re.split(r"(`[^`]+`)", text)
    out = []
    for p in parts:
        if p.startswith("`") and p.endswith("`") and len(p) > 1:
            out.append(f"<code>{html.escape(p[1:-1])}</code>")
            continue
        s = html.escape(p, quote=False)
        s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
        s = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, s)
        out.append(s)
    return "".join(out)

def link(m):
    text, url = m.group(1), m.group(2)
    cls = ' class="ex"' if url.startswith("../") else ""
    return f'<a href="{url}"{cls}>{text}</a>'

# ---------- code highlight (Python 風格) ----------
PY = re.compile(
    r"(?P<com>#[^\n]*)"
    r"|(?P<str>\"[^\"\n]*\"|'[^'\n]*')"
    r"|(?P<kw>\b(?:def|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|"
    r"class|import|from|continue|break|lambda|with|as|pass|yield|nonlocal)\b)"
    r"|(?P<num>\b\d+\b)"
    r"|(?P<fn>\b[A-Za-z_]\w*(?=\())"
)

def highlight(code, lang):
    if lang != "python":
        return html.escape(code)
    out, pos = [], 0
    for m in PY.finditer(code):
        out.append(html.escape(code[pos:m.start()]))
        out.append(f'<span class="t-{m.lastgroup}">{html.escape(m.group())}</span>')
        pos = m.end()
    out.append(html.escape(code[pos:]))
    return "".join(out)

# ---------- block ----------
def split_row(line):
    cells, buf, in_code = [], "", False
    for ch in line.strip().strip("|"):
        if ch == "`": in_code = not in_code
        if ch == "|" and not in_code:
            cells.append(buf.strip()); buf = ""
        else:
            buf += ch
    cells.append(buf.strip())
    return cells

used_ids = {}
def make_id(text):
    base = re.sub(r"[^\w一-鿿]+", "-", text).strip("-").lower() or "sec"
    n = used_ids.get(base, 0); used_ids[base] = n + 1
    return base if n == 0 else f"{base}-{n}"

def convert(md):
    lines = md.split("\n")
    body, toc = [], []
    card_open = False
    i = 0

    def close_card():
        nonlocal card_open
        if card_open:
            body.append("</div></details>"); card_open = False

    while i < len(lines):
        line = lines[i]
        s = line.strip()

        if s.startswith("```"):
            lang = s[3:].strip()
            i += 1; buf = []
            while i < len(lines) and not lines[i].strip().startswith("```"):
                buf.append(lines[i]); i += 1
            i += 1
            code = "\n".join(buf)
            body.append(f'<div class="code"><button class="copy" title="複製">複製</button>'
                        f'<pre><code>{highlight(code, lang)}</code></pre></div>')
            continue

        m = re.match(r"^(#{1,4})\s+(.*)$", s)
        if m:
            level, text = len(m.group(1)), m.group(2)
            close_card()
            hid = make_id(text)
            if level == 1:
                body.append(f'<h1 id="{hid}">{inline(text)}</h1>')
            elif level == 4:
                body.append(f'<details class="card" open id="{hid}"><summary><h4>{inline(text)}</h4></summary><div class="card-body">')
                card_open = True
                toc.append((4, text, hid))
            else:
                body.append(f'<h{level} id="{hid}">{inline(text)}</h{level}>')
                toc.append((level, text, hid))
            i += 1; continue

        if s == "---":
            close_card(); body.append("<hr>"); i += 1; continue

        if s.startswith(">"):
            buf = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip()[1:].strip()); i += 1
            body.append("<blockquote>" + "<br>".join(inline(b) for b in buf) + "</blockquote>")
            continue

        if s.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[i+1].strip()):
            head = split_row(s); i += 2; rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(split_row(lines[i])); i += 1
            t = ['<div class="table-wrap"><table><thead><tr>']
            t += [f"<th>{inline(c)}</th>" for c in head]
            t.append("</tr></thead><tbody>")
            for r in rows:
                cls = ' class="sub"' if r and r[0].startswith("↳") else ""
                t.append(f"<tr{cls}>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
            t.append("</tbody></table></div>")
            body.append("".join(t)); continue

        if re.match(r"^(- |\d+\. )", s):
            ordered = bool(re.match(r"^\d+\. ", s))
            tag = "ol" if ordered else "ul"
            items = []
            while i < len(lines) and re.match(r"^(- |\d+\. )", lines[i].strip()):
                items.append(re.sub(r"^(- |\d+\. )", "", lines[i].strip())); i += 1
            body.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in items) + f"</{tag}>")
            continue

        if not s:
            i += 1; continue

        buf = []
        while i < len(lines) and lines[i].strip() and not re.match(r"^(#|```|\||>|- |\d+\. |---$)", lines[i].strip()):
            buf.append(lines[i].strip()); i += 1
        body.append("<p>" + inline(" ".join(buf)) + "</p>")

    close_card()
    return "\n".join(body), toc

def build_toc(toc):
    out = ['<ul class="toc">']
    for level, text, hid in toc:
        label = html.escape(re.sub(r"`|\*\*", "", text))
        out.append(f'<li class="l{level}"><a href="#{hid}" data-id="{hid}">{label}</a></li>')
    out.append("</ul>")
    return "\n".join(out)

TEMPLATE = """<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LeetCode 刷題重點筆記</title>
<style>
:root {
  --bg: #faf9f7; --panel: #ffffff; --side: #f3f1ed; --text: #1f2328; --muted: #6a6f76;
  --line: #e4e0d9; --accent: #0f766e; --accent-soft: #e3f2ef; --code-bg: #f5f3ef;
  --t-com: #8a8f98; --t-kw: #a3195b; --t-str: #2f7d32; --t-num: #b45309; --t-fn: #1d4ed8;
  --row: #fbfaf8;
}
[data-theme="dark"] {
  --bg: #15171a; --panel: #1c1f23; --side: #181a1e; --text: #e6e6e3; --muted: #9aa0a6;
  --line: #2e3238; --accent: #4fd1c5; --accent-soft: #1d3331; --code-bg: #121417;
  --t-com: #7d8590; --t-kw: #ff7ab2; --t-str: #8bd17c; --t-num: #f0a35e; --t-fn: #79b8ff;
  --row: #1f2226;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 16px; }
body {
  margin: 0; background: var(--bg); color: var(--text);
  font: 16px/1.75 -apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif;
}
aside {
  position: fixed; top: 0; left: 0; bottom: 0; width: 290px; overflow-y: auto;
  background: var(--side); border-right: 1px solid var(--line); padding: 20px 14px 40px;
}
aside .brand { font-weight: 700; font-size: 15px; margin: 0 6px 12px; }
aside input {
  width: 100%; padding: 8px 10px; border: 1px solid var(--line); border-radius: 8px;
  background: var(--panel); color: var(--text); font-size: 14px; margin-bottom: 10px;
}
.tools { display: flex; gap: 6px; margin-bottom: 14px; flex-wrap: wrap; }
.tools button {
  flex: 1; font-size: 12px; padding: 6px 4px; border-radius: 7px; cursor: pointer;
  border: 1px solid var(--line); background: var(--panel); color: var(--text);
}
.tools button:hover { border-color: var(--accent); color: var(--accent); }
.toc { list-style: none; margin: 0; padding: 0; font-size: 13.5px; }
.toc li a {
  display: block; padding: 3px 8px; border-radius: 6px; color: var(--text);
  text-decoration: none; line-height: 1.45; border-left: 2px solid transparent;
}
.toc li a:hover { background: var(--accent-soft); }
.toc li a.active { background: var(--accent-soft); color: var(--accent); border-left-color: var(--accent); font-weight: 600; }
.toc .l2 a { font-weight: 700; margin-top: 12px; font-size: 14px; }
.toc .l3 a { padding-left: 16px; margin-top: 2px; }
.toc .l4 a { padding-left: 30px; color: var(--muted); font-size: 12.5px; }
.toc li.hide { display: none; }
main { margin-left: 290px; padding: 40px 48px 120px; }
.content { max-width: 940px; margin: 0 auto; }
h1 { font-size: 30px; margin: 0 0 8px; }
h2 {
  font-size: 24px; margin: 64px 0 18px; padding-bottom: 8px;
  border-bottom: 2px solid var(--accent);
}
h3 { font-size: 19px; margin: 36px 0 12px; color: var(--accent); }
h4 { display: inline; font-size: 16.5px; margin: 0; }
p, li { margin: 8px 0; }
ul, ol { padding-left: 22px; }
a { color: var(--accent); }
a.ex {
  text-decoration: none; background: var(--accent-soft); padding: 1px 7px; border-radius: 6px;
  font-size: 13.5px; white-space: nowrap; display: inline-block; margin: 2px 0;
}
a.ex:hover { text-decoration: underline; }
blockquote {
  margin: 12px 0 0; padding: 10px 16px; border-left: 4px solid var(--accent);
  background: var(--panel); color: var(--muted); border-radius: 0 8px 8px 0; font-size: 14.5px;
}
hr { border: 0; border-top: 1px dashed var(--line); margin: 48px 0; }
code {
  font-family: "SF Mono", Menlo, Consolas, monospace; font-size: 0.88em;
  background: var(--code-bg); padding: 1px 5px; border-radius: 5px;
}
.code { position: relative; margin: 12px 0; }
.code pre {
  margin: 0; padding: 14px 16px; overflow-x: auto; background: var(--code-bg);
  border: 1px solid var(--line); border-radius: 10px; line-height: 1.6;
}
.code pre code { background: none; padding: 0; font-size: 13.5px; }
.copy {
  position: absolute; top: 8px; right: 8px; font-size: 12px; padding: 3px 9px; cursor: pointer;
  border: 1px solid var(--line); border-radius: 6px; background: var(--panel); color: var(--muted);
  opacity: 0; transition: opacity .15s;
}
.code:hover .copy { opacity: 1; }
.t-com { color: var(--t-com); font-style: italic; }
.t-kw { color: var(--t-kw); font-weight: 600; }
.t-str { color: var(--t-str); }
.t-num { color: var(--t-num); }
.t-fn { color: var(--t-fn); }
.table-wrap { overflow-x: auto; margin: 12px 0; border: 1px solid var(--line); border-radius: 10px; }
table { border-collapse: collapse; width: 100%; font-size: 14.5px; background: var(--panel); }
th, td { padding: 9px 12px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); }
th { background: var(--side); font-weight: 700; white-space: nowrap; }
tbody tr:nth-child(even) td { background: var(--row); }
tbody tr:last-child td { border-bottom: 0; }
td:first-child { font-weight: 600; min-width: 150px; }
td code { white-space: nowrap; }
tr.sub td { color: var(--muted); font-size: 14px; }
tr.sub td:first-child { font-weight: 400; padding-left: 28px; }
.card {
  background: var(--panel); border: 1px solid var(--line); border-radius: 12px;
  margin: 14px 0; padding: 0 18px; scroll-margin-top: 16px;
}
.card > summary {
  cursor: pointer; padding: 12px 0; list-style: none; display: flex; align-items: center; gap: 8px;
}
.card > summary::-webkit-details-marker { display: none; }
.card > summary::before {
  content: "▸"; color: var(--accent); transition: transform .15s; display: inline-block;
}
.card[open] > summary::before { transform: rotate(90deg); }
.card[open] > summary { border-bottom: 1px solid var(--line); }
.card-body { padding: 4px 0 12px; }
.card-body > p:first-child { font-weight: 600; }
.meta { color: var(--muted); font-size: 13px; margin-bottom: 4px; }
#menu {
  display: none; position: fixed; top: 12px; left: 12px; z-index: 20; padding: 6px 12px;
  border-radius: 8px; border: 1px solid var(--line); background: var(--panel); color: var(--text);
}
@media (max-width: 900px) {
  aside { transform: translateX(-100%); transition: transform .2s; z-index: 10; width: 280px; }
  aside.open { transform: none; box-shadow: 0 0 30px rgba(0,0,0,.25); }
  main { margin-left: 0; padding: 56px 18px 80px; }
  #menu { display: block; }
}
</style>
</head>
<body>
<button id="menu">☰ 目錄</button>
<aside id="side">
  <div class="brand">LeetCode 刷題重點筆記</div>
  <input id="q" type="search" placeholder="搜尋題型、演算法…">
  <div class="tools">
    <button id="expand">全部展開</button>
    <button id="collapse">全部收合</button>
    <button id="theme">深色</button>
  </div>
  __TOC__
</aside>
<main><div class="content">
<div class="meta">由 Study-Notes.md 產生 · __TIME__</div>
__BODY__
</div></main>
<script>
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
// 主題
const root = document.documentElement;
const saved = localStorage.getItem("notes-theme");
const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
function setTheme(t) { root.dataset.theme = t; $("#theme").textContent = t === "dark" ? "淺色" : "深色"; localStorage.setItem("notes-theme", t); }
setTheme(saved || (prefersDark ? "dark" : "light"));
$("#theme").onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");
// 展開 / 收合
$("#expand").onclick = () => $$("details.card").forEach(d => d.open = true);
$("#collapse").onclick = () => $$("details.card").forEach(d => d.open = false);
// 點目錄時，若目標是收合的卡片就打開
$$(".toc a").forEach(a => a.addEventListener("click", () => {
  const el = document.getElementById(a.dataset.id);
  if (el && el.tagName === "DETAILS") el.open = true;
  $("#side").classList.remove("open");
}));
// 搜尋目錄
$("#q").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  $$(".toc li").forEach(li => li.classList.toggle("hide", q && !li.textContent.toLowerCase().includes(q)));
});
// 複製程式碼
$$(".copy").forEach(b => b.onclick = () => {
  navigator.clipboard.writeText(b.nextElementSibling.innerText);
  b.textContent = "已複製"; setTimeout(() => b.textContent = "複製", 1200);
});
// 目前閱讀位置
const links = Object.fromEntries($$(".toc a").map(a => [a.dataset.id, a]));
const targets = $$("h2[id], h3[id], details.card[id]");
function spy() {
  let cur = null;
  for (const t of targets) { if (t.getBoundingClientRect().top < 120) cur = t; else break; }
  $$(".toc a.active").forEach(a => a.classList.remove("active"));
  if (cur && links[cur.id]) {
    const a = links[cur.id]; a.classList.add("active");
    const r = a.getBoundingClientRect(), s = $("#side");
    if (r.top < 80 || r.bottom > innerHeight - 20) a.scrollIntoView({ block: "center" });
  }
}
addEventListener("scroll", () => requestAnimationFrame(spy), { passive: true }); spy();
// 手機版目錄
$("#menu").onclick = () => $("#side").classList.toggle("open");
</script>
</body>
</html>
"""

def main():
    md = open(SRC, encoding="utf-8").read()
    body, toc = convert(md)
    out = (TEMPLATE.replace("__TOC__", build_toc(toc))
                   .replace("__TIME__", datetime.now().strftime("%Y-%m-%d %H:%M"))
                   .replace("__BODY__", body))
    open(OUT, "w", encoding="utf-8").write(out)
    print(f"已產生 {os.path.relpath(OUT, os.path.dirname(HERE))}：{len(toc)} 個目錄項目")

if __name__ == "__main__":
    main()
