/*
 * review/notes_viz.js — Study-Notes.html 的互動動畫
 *
 * 由 build_notes_html.py 內嵌進 HTML；哪個標題放哪個動畫，寫在 build_notes_html.py 的 VIZ_MAP。
 * 每個動畫 = 用一個小例子實際跑演算法，每一步呼叫 S(說明, ...面板) 存下快照，播放器逐格播放。
 *
 * 面板種類：
 *   A(標題, 值陣列, {cls, ptr, base, off, noidx})   陣列（cls: 索引→樣式，ptr: 索引→指標文字）
 *   T(標題, 二維陣列, {ch, rh, corner, cls})         表格（cls: "r,c"→樣式）
 *   G(標題, 節點, 邊, {ncls, nsub, w, h})            圖 / 樹（節點 {id,x,y,t}，邊 {a,b,w,d,c,bend}）
 *   V({名稱: 值})                                    變數
 *   C(標題, 字串陣列, {cls})                         標籤列表
 *   IV(標題, 區間, {min, max, line})                 區間條
 * 樣式：cur 目前、cmp 比較中、ok 成功 / 已確定、bad 失敗 / 淘汰、dim 不考慮、mark 剛更新、win 視窗範圍
 */
(function (global) {
"use strict";

const VIZ = {};
function def(key, title, build, opts) { VIZ[key] = { title, build, opts: opts || {} }; }
const clone = (o) => JSON.parse(JSON.stringify(o));
function run(fn) {
  const F = [];
  fn((msg, ...p) => F.push({ msg, panels: clone(p.filter(Boolean)) }));
  return F;
}
const A = (label, vals, o) => Object.assign({ t: "arr", label, vals }, o);
const T = (label, rows, o) => Object.assign({ t: "tbl", label, rows }, o);
const G = (label, nodes, edges, o) => Object.assign({ t: "graph", label, nodes, edges }, o);
const V = (vars, label) => ({ t: "vars", vars, label });
const C = (label, items, o) => Object.assign({ t: "chips", label, items }, o);
const IV = (label, items, o) => Object.assign({ t: "iv", label, items }, o);

function rg(a, b, c, o) { o = o || {}; for (let k = a; k <= b; k++) o[k] = c; return o; }
function ptr(...pairs) {
  const o = {};
  for (const [k, l] of pairs) { if (k == null) continue; o[k] = o[k] ? o[k] + " " + l : l; }
  return o;
}
const INF = "∞", NINF = "−∞";
const show = (x) => (x === Infinity ? INF : x === -Infinity ? NINF : x);

// 以 heap 索引表示的二元樹（i 的子節點為 2i+1、2i+2，null 表示沒有節點）
function heapTree(arr, W, H) {
  W = W || 420; H = H || 200;
  const pos = {}; let order = 0, maxd = 0;
  (function ino(i, d) {
    if (i >= arr.length || arr[i] == null) return;
    ino(2 * i + 1, d + 1); pos[i] = { x: order++, d }; maxd = Math.max(maxd, d); ino(2 * i + 2, d + 1);
  })(0, 0);
  const nodes = [], edges = [];
  for (const k in pos) {
    const i = +k;
    nodes.push({ id: i, t: arr[i], x: ((pos[k].x + 0.5) * W) / order, y: 26 + (pos[k].d * (H - 60)) / Math.max(maxd, 1) });
    if (i > 0) edges.push({ a: (i - 1) >> 1, b: i });
  }
  return { nodes, edges };
}

// 一般樹的整齊排版：葉子由左到右排，父節點放在子節點中間
function tidy(root, kids, W, H) {
  let leaf = 0, maxd = 0; const tmp = [], edges = [];
  (function dfs(n, d) {
    maxd = Math.max(maxd, d);
    const ks = kids(n);
    let x;
    if (!ks.length) x = leaf++;
    else {
      const xs = ks.map((k) => { edges.push({ a: n.id, b: k.id }); return dfs(k, d + 1); });
      x = (Math.min(...xs) + Math.max(...xs)) / 2;
    }
    tmp.push({ n, x, d });
    return x;
  })(root, 0);
  const nodes = tmp.map(({ n, x, d }) => ({ id: n.id, t: n.t, x: 30 + (x * (W - 60)) / Math.max(leaf - 1, 1), y: 24 + (d * (H - 58)) / Math.max(maxd, 1) }));
  return { nodes, edges };
}

/* ========================= 陣列、字串與雜湊 ========================= */

def("hash", "Two Sum：邊掃描邊查 Hash Map", () => run((S) => {
  const nums = [3, 8, 4, 11, 6], target = 10, seen = new Map();
  const items = () => [...seen].map(([k, v]) => `${k} → ${v}`);
  S(`找兩個數相加 = ${target}。每看到一個 x，就去 seen 查「target − x」出現過沒。`, A("nums", nums), V({ target }), C("seen（值 → 索引）", items()));
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i], need = target - x;
    if (seen.has(need)) {
      const j = seen.get(need), hi = [...seen.keys()].indexOf(need);
      S(`x = ${x}，需要 ${need} → seen 裡有（索引 ${j}）！答案是 [${j}, ${i}]`, A("nums", nums, { cls: { [j]: "ok", [i]: "ok" }, ptr: ptr([i, "i"]) }), V({ x, "target − x": need }), C("seen（值 → 索引）", items(), { cls: { [hi]: "ok" } }));
      return;
    }
    S(`x = ${x}，需要 ${need} → seen 裡沒有`, A("nums", nums, { cls: { [i]: "cur" }, ptr: ptr([i, "i"]) }), V({ x, "target − x": need }), C("seen（值 → 索引）", items()));
    seen.set(x, i);
    S(`把 ${x} → ${i} 存進 seen，之後只要 O(1) 就查得到`, A("nums", nums, { cls: { [i]: "cur" }, ptr: ptr([i, "i"]) }), V({ x, "target − x": need }), C("seen（值 → 索引）", items(), { cls: { [seen.size - 1]: "mark" } }));
  }
}));

def("string", "回文：從中心往外擴", () => run((S) => {
  const s = [..."aabcbd"], n = s.length; let best = [0, 0];
  const bestP = () => A("目前最長回文", s, { cls: rg(best[0], best[1], "ok") });
  S("每個位置都當一次中心：奇數長度（一個字元）和偶數長度（兩個字元）各試一次。", A("s", s), bestP());
  for (let i = 0; i < n; i++) {
    for (const odd of [true, false]) {
      let l = i, r = odd ? i : i + 1;
      if (r >= n) continue;
      const name = odd ? `s[${i}]` : `s[${i}]、s[${i + 1}] 之間`;
      while (l >= 0 && r < n && s[l] === s[r]) {
        S(`中心 ${name}：s[${l}] = s[${r}] = '${s[l]}' → 相同，往外擴`, A("s", s, { cls: rg(l, r, "win"), ptr: ptr([l, "L"], [r, "R"]) }), bestP());
        l--; r++;
      }
      const why = l < 0 || r >= n ? "碰到邊界" : `s[${l}] = '${s[l]}' ≠ s[${r}] = '${s[r]}'`;
      const len = r - l - 1;
      if (len > best[1] - best[0] + 1) {
        best = [l + 1, r - 1];
        S(`${why} → 停止。回文長度 ${len}，比目前最長還長 → 更新`, A("s", s, { cls: rg(l + 1, r - 1, "ok"), ptr: ptr([l >= 0 ? l : null, "L"], [r < n ? r : null, "R"]) }), bestP());
      } else {
        S(`中心 ${name}：${why} → 停止，長度 ${len}`, A("s", s, { cls: Object.assign(len > 0 ? rg(l + 1, r - 1, "win") : {}, l >= 0 ? { [l]: "bad" } : {}, r < n ? { [r]: "bad" } : {}), ptr: ptr([l >= 0 ? l : null, "L"], [r < n ? r : null, "R"]) }), bestP());
      }
    }
  }
  S(`全部中心都試過，最長回文是 "${s.slice(best[0], best[1] + 1).join("")}"。時間 O(n²)、空間 O(1)。`, A("s", s, { cls: rg(best[0], best[1], "ok") }), bestP());
}));

def("cyclic", "Cyclic Sort：把值 x 換到索引 x−1", () => run((S) => {
  const nums = [4, 3, 2, 7, 8, 2, 3, 1], n = nums.length;
  S("值域是 1~n：值 x 應該待在索引 x−1。i 停在原地，一直交換到 nums[i] 歸位或發現重複為止。", A("nums", nums));
  let i = 0;
  while (i < n) {
    const j = nums[i] - 1;
    if (nums[i] !== nums[j]) {
      S(`nums[${i}] = ${nums[i]}，應該放在索引 ${j}，那裡現在是 ${nums[j]} → 交換`, A("nums", nums, { cls: { [i]: "cur", [j]: "cmp" }, ptr: ptr([i, "i"], [j, "目標"]) }));
      [nums[i], nums[j]] = [nums[j], nums[i]];
      S(`${nums[j]} 歸位了；i 不動，繼續檢查換過來的 ${nums[i]}`, A("nums", nums, { cls: { [i]: "cur", [j]: "ok" }, ptr: ptr([i, "i"]) }));
    } else {
      S(i === j ? `nums[${i}] = ${nums[i]} 已經在正確位置 → i 往右` : `nums[${i}] = ${nums[i]}，但索引 ${j} 已經放著 ${nums[j]}（重複）→ 放著不管，i 往右`, A("nums", nums, { cls: i === j ? { [i]: "ok" } : { [i]: "bad", [j]: "ok" }, ptr: ptr([i, "i"]) }));
      i++;
    }
  }
  const cls = {}, miss = [], dup = [];
  nums.forEach((v, k) => { if (v !== k + 1) { cls[k] = "bad"; miss.push(k + 1); dup.push(v); } else cls[k] = "ok"; });
  S(`再掃一次：nums[k] ≠ k+1 的位置 → 缺少 ${miss.join("、")}；那些位置上的 ${[...new Set(dup)].join("、")} 是重複的數。`, A("nums", nums, { cls }), C("缺失的數", miss.map(String)));
}));

def("kmp", "KMP：失配時不從頭比", () => run((S) => {
  const p = [..."ababc"], m = p.length, lps = Array(m).fill(0);
  S("第 1 階段：建 lps 表。lps[i] = p[0..i] 的「最長相同前後綴」長度。", A("pattern p", p), A("lps", lps));
  let j = 0;
  for (let i = 1; i < m; i++) {
    while (j > 0 && p[i] !== p[j]) {
      S(`p[${i}] = '${p[i]}' ≠ p[${j}] = '${p[j]}' → j 退回 lps[${j - 1}] = ${lps[j - 1]}`, A("pattern p", p, { cls: { [i]: "bad", [j]: "bad" }, ptr: ptr([i, "i"], [j, "j"]) }), A("lps", lps));
      j = lps[j - 1];
    }
    if (p[i] === p[j]) {
      S(`p[${i}] = p[${j}] = '${p[i]}' → 前後綴多一個字元，j = ${j + 1}`, A("pattern p", p, { cls: { [i]: "ok", [j]: "ok" }, ptr: ptr([i, "i"], [j, "j"]) }), A("lps", lps));
      j++;
    } else {
      S(`p[${i}] = '${p[i]}' ≠ p[0] = '${p[0]}' → 沒有相同前後綴`, A("pattern p", p, { cls: { [i]: "bad", [0]: "bad" }, ptr: ptr([i, "i"], [0, "j"]) }), A("lps", lps));
    }
    lps[i] = j;
    S(`lps[${i}] = ${j}`, A("pattern p", p, { ptr: ptr([i, "i"]) }), A("lps", lps, { cls: { [i]: "mark" } }));
  }
  const t = [..."abababcab"], n = t.length;
  S("第 2 階段：在 text 中找 pattern。下方的 pattern 會依目前對齊的位置往右滑。", A("text", t, { wide: true }), A("pattern", p, { wide: true }), A("lps", lps));
  j = 0;
  for (let i = 0; i < n; i++) {
    while (j > 0 && t[i] !== p[j]) {
      S(`t[${i}] = '${t[i]}' ≠ p[${j}] = '${p[j]}' → 失配。前面已經對上的 ${j} 個字元裡，前 lps[${j - 1}] = ${lps[j - 1]} 個不用重比`, A("text", t, { wide: true, cls: Object.assign(rg(i - j, i - 1, "win"), { [i]: "bad" }), ptr: ptr([i, "i"]) }), A("pattern", p, { wide: true, off: i - j, cls: { [j]: "bad" } }), A("lps", lps, { cls: { [j - 1]: "mark" } }));
      j = lps[j - 1];
      S(`pattern 直接滑到 j = ${j} 對齊 t[${i}]`, A("text", t, { wide: true, cls: Object.assign(j ? rg(i - j, i - 1, "win") : {}, { [i]: "cur" }), ptr: ptr([i, "i"]) }), A("pattern", p, { wide: true, off: i - j, cls: Object.assign(j ? rg(0, j - 1, "win") : {}, { [j]: "cur" }) }), A("lps", lps));
    }
    if (t[i] === p[j]) {
      j++;
      S(`t[${i}] = p[${j - 1}] = '${t[i]}' → 相同，j = ${j}`, A("text", t, { wide: true, cls: Object.assign(rg(i - j + 1, i - 1, "win"), { [i]: "ok" }), ptr: ptr([i, "i"]) }), A("pattern", p, { wide: true, off: i - j + 1, cls: Object.assign(rg(0, j - 2, "win"), { [j - 1]: "ok" }) }), A("lps", lps));
    } else {
      S(`t[${i}] = '${t[i]}' ≠ p[0] → 換下一個字元`, A("text", t, { wide: true, cls: { [i]: "bad" }, ptr: ptr([i, "i"]) }), A("pattern", p, { wide: true, off: i, cls: { 0: "bad" } }), A("lps", lps));
    }
    if (j === m) {
      S(`j = ${m}：完整匹配！起點 = ${i - m + 1}。時間 O(n + m)。`, A("text", t, { wide: true, cls: rg(i - m + 1, i, "ok") }), A("pattern", p, { wide: true, off: i - m + 1, cls: rg(0, m - 1, "ok") }), A("lps", lps));
      j = lps[j - 1];
    }
  }
  S("text 掃描完畢。text 的指標 i 從不後退，所以總時間是 O(n + m)。", A("text", t, { wide: true, cls: rg(4, 8, "ok") }), A("lps", lps));
}));

/* ========================= 指標與區間 ========================= */

def("two", "相向雙指標：已排序陣列找兩數和", () => run((S) => {
  const nums = [1, 3, 4, 6, 8, 11], target = 10; let l = 0, r = nums.length - 1;
  const dim = () => { const o = {}; nums.forEach((_, k) => { if (k < l || k > r) o[k] = "dim"; }); return o; };
  S(`找兩數和 = ${target}。L 從最左、R 從最右開始夾。`, A("nums", nums, { ptr: ptr([l, "L"], [r, "R"]) }), V({ target }));
  while (l < r) {
    const s = nums[l] + nums[r];
    if (s === target) {
      S(`${nums[l]} + ${nums[r]} = ${s} → 找到了！`, A("nums", nums, { cls: Object.assign(dim(), { [l]: "ok", [r]: "ok" }), ptr: ptr([l, "L"], [r, "R"]) }), V({ target, sum: s }));
      return;
    }
    const small = s < target;
    S(`${nums[l]} + ${nums[r]} = ${s} ${small ? "<" : ">"} ${target} → ${small ? `太小，${nums[l]} 配最大的都不夠，L 右移` : `太大，${nums[r]} 配最小的都太多，R 左移`}`, A("nums", nums, { cls: Object.assign(dim(), { [l]: "cmp", [r]: "cmp", [small ? l : r]: "bad" }), ptr: ptr([l, "L"], [r, "R"]) }), V({ target, sum: s }));
    small ? l++ : r--;
  }
}));

def("fastslow", "快慢指標：找環與環的入口", () => run((S) => {
  const P = { 1: [40, 110], 2: [110, 110], 3: [180, 110], 4: [255, 45], 5: [330, 110], 6: [255, 175] };
  const next = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 3 };
  const nodes = Object.keys(P).map((k) => ({ id: +k, x: P[k][0], y: P[k][1] }));
  const edges = Object.keys(next).map((k) => ({ a: +k, b: next[k], d: true }));
  const g = (s, f, msg, ok) => {
    const ncls = {}, nsub = {};
    ncls[s] = "cur"; ncls[f] = s === f ? (ok || "ok") : "cmp";
    nsub[s] = "slow"; nsub[f] = s === f ? "slow fast" : "fast";
    S(msg, G("鏈結串列（6 → 3 形成環）", nodes, edges, { ncls, nsub, w: 380, h: 210 }));
  };
  let s = 1, f = 1;
  g(s, f, "slow 一次走 1 步、fast 一次走 2 步，兩個都從 head 出發。");
  do {
    s = next[s]; f = next[next[f]];
    g(s, f, s === f ? `相遇在節點 ${s} → 有環！` : `slow 走到 ${s}，fast 走到 ${f}`);
  } while (s !== f);
  s = 1;
  g(s, f, "第 2 階段：slow 回到 head，兩個都改成一次走 1 步。");
  while (s !== f) {
    s = next[s]; f = next[f];
    g(s, f, s === f ? `再次相遇在節點 ${s} → 這就是環的入口` : `slow 走到 ${s}，fast 走到 ${f}`, "ok");
  }
}));

def("window", "滑動視窗：最長不重複子字串", () => run((S) => {
  const s = [..."abcabcbb"], cnt = new Map(); let l = 0, ans = 0;
  const win = (r, extra) => A("s", s, { cls: Object.assign(r >= l ? rg(l, r, "win") : {}, extra || {}), ptr: ptr([l, "L"], [r, "R"]) });
  const set = () => C("視窗內的字元", [...cnt].filter(([, v]) => v > 0).map(([k, v]) => (v > 1 ? `${k} ×${v}` : k)));
  S("R 一直往右擴張；視窗出現重複字元（不合法）時，收縮 L。", A("s", s), V({ ans }));
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    cnt.set(c, (cnt.get(c) || 0) + 1);
    S(`加入 s[${r}] = '${c}'`, win(r, { [r]: "cur" }), set(), V({ ans }));
    while (cnt.get(c) > 1) {
      S(`'${c}' 重複了 → 移出 s[${l}] = '${s[l]}'，L 右移`, win(r, { [l]: "bad", [r]: "cur" }), set(), V({ ans }));
      cnt.set(s[l], cnt.get(s[l]) - 1); l++;
    }
    const before = ans; ans = Math.max(ans, r - l + 1);
    S(`視窗合法，長度 ${r - l + 1}${ans > before ? ` → 更新 ans = ${ans}` : ""}`, win(r, ans > before ? rg(l, r, "ok") : {}), set(), V({ ans }));
  }
  S(`結束：ans = ${ans}。每個字元最多進出視窗一次，時間 O(n)。`, A("s", s), V({ ans }));
}));

def("prefix", "前綴和 + Hash：和為 k 的子陣列個數", () => run((S) => {
  const nums = [1, 2, 1, 2, 1], k = 3, count = new Map([[0, 1]]), first = new Map([[0, -1]]), pres = [];
  let pre = 0, ans = 0;
  const cnt = () => C("count（前綴和 → 出現次數）", [...count].map(([a, b]) => `${a} : ${b}`));
  S(`找和 = ${k} 的子陣列。區間和 = pre[j] − pre[i]，所以只要問「前面有幾個前綴和 = pre − k」。count 先放 {0: 1}（空前綴）。`, A("nums", nums), A("pre", pres), cnt(), V({ k, ans }));
  for (let i = 0; i < nums.length; i++) {
    pre += nums[i]; pres.push(pre);
    const need = pre - k, c = count.get(need) || 0;
    const j = first.get(need);
    ans += c;
    S(c ? `pre = ${pre}，pre − k = ${need} 出現過 ${c} 次 → ans += ${c}（例如綠色這段和 = ${k}）` : `pre = ${pre}，pre − k = ${need} 沒出現過`, A("nums", nums, { cls: c ? rg(j + 1, i, "ok") : { [i]: "cur" } }), A("pre", pres, { cls: { [i]: "cur" } }), cnt(), V({ pre, "pre − k": need, ans }));
    count.set(pre, (count.get(pre) || 0) + 1);
    if (!first.has(pre)) first.set(pre, i);
  }
  S(`結束：共 ${ans} 個子陣列。一次掃描，時間 O(n)。`, A("nums", nums), A("pre", pres), cnt(), V({ ans }));
}));

def("intervals", "合併區間：排序後和最後一個比", () => run((S) => {
  const iv = [[1, 3], [2, 6], [8, 10], [9, 12], [15, 18]], res = [];
  const box = { min: 0, max: 20 };
  const inp = (cur) => IV("輸入（已依起點排序）", iv.map(([s, e], k) => ({ s, e, c: k < cur ? "dim" : k === cur ? "cur" : "" })), box);
  const out = (c) => IV("結果", res.map(([s, e], k) => ({ s, e, c: k === res.length - 1 ? c : "" })), box);
  S("先依起點排序，再一個一個和「結果的最後一個區間」比較。", inp(-1), out());
  res.push([...iv[0]]);
  S(`第一個區間 [${iv[0]}] 直接放進結果`, inp(0), out("mark"));
  for (let k = 1; k < iv.length; k++) {
    const [s, e] = iv[k], last = res[res.length - 1];
    if (s <= last[1]) {
      S(`[${s},${e}] 的起點 ${s} ≤ 最後一個的終點 ${last[1]} → 重疊`, inp(k), out("cmp"));
      last[1] = Math.max(last[1], e);
      S(`合併成 [${last}]`, inp(k), out("mark"));
    } else {
      S(`[${s},${e}] 的起點 ${s} > ${last[1]} → 不重疊`, inp(k), out(""));
      res.push([s, e]);
      S(`放進結果`, inp(k), out("mark"));
    }
  }
  S(`完成：${res.map((x) => `[${x}]`).join(" ")}。排序 O(n log n)。`, inp(iv.length), out("ok"));
}));

def("sweep", "掃描線：同時最多重疊幾個", () => run((S) => {
  const iv = [[1, 5], [2, 6], [4, 8], [7, 9], [10, 12]];
  const ev = [];
  iv.forEach(([s, e]) => { ev.push([s, 1]); ev.push([e, -1]); });
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const box = { min: 0, max: 13 };
  const bars = (t) => IV("區間（[s, e)）", iv.map(([s, e]) => ({ s, e, c: t != null && s <= t && t < e ? "win" : "" })), Object.assign({ line: t }, box));
  const evs = (k) => A("事件（時間, ±1）", ev.map(([t, d]) => `${t}:${d > 0 ? "+1" : "−1"}`), { cls: rg(0, k - 1, "dim", { [k]: "cur" }) });
  let cur = 0, best = 0;
  S("每個區間拆成「開始 +1」「結束 −1」兩個事件，依時間排序（同時間 −1 先）。", bars(null), evs(-1), V({ cur, best }));
  ev.forEach(([t, d], k) => {
    cur += d; const up = cur > best; best = Math.max(best, cur);
    S(`時間 ${t}：${d > 0 ? "有區間開始，cur + 1" : "有區間結束，cur − 1"} → cur = ${cur}${up ? `，更新 best = ${best}` : ""}`, bars(t), evs(k), V({ cur, best }));
  });
  S(`結束：同一時間最多 ${best} 個區間重疊。`, bars(null), evs(ev.length), V({ best }));
}));

/* ========================= 堆疊、佇列與堆積 ========================= */

def("stack", "Stack：括號配對", () => run((S) => {
  const s = [..."({[]})(]"], pair = { ")": "(", "]": "[", "}": "{" }, st = [];
  S("遇到左括號就 push；遇到右括號就 pop 出最近的一個，看是否配對。", A("s", s), A("stack", st));
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (pair[c]) {
      const top = st[st.length - 1];
      if (top !== pair[c]) {
        S(`'${c}' 需要 '${pair[c]}'，但堆疊頂是 '${top ?? "（空）"}' → 不合法！`, A("s", s, { cls: rg(0, i - 1, "dim", { [i]: "bad" }) }), A("stack", st, { cls: { [st.length - 1]: "bad" } }));
        return;
      }
      S(`'${c}' 和堆疊頂 '${top}' 配對 → pop`, A("s", s, { cls: rg(0, i - 1, "dim", { [i]: "ok" }) }), A("stack", st, { cls: { [st.length - 1]: "ok" } }));
      st.pop();
    } else {
      st.push(c);
      S(`'${c}' 是左括號 → push`, A("s", s, { cls: rg(0, i - 1, "dim", { [i]: "cur" }) }), A("stack", st, { cls: { [st.length - 1]: "mark" } }));
    }
  }
}));

const monoStack = (S) => {
  const nums = [2, 1, 2, 4, 3], n = nums.length, res = Array(n).fill(-1), st = [];
  const stp = (c) => A("stack（存索引，對應值由底到頂遞減）", st.map((k) => `${k}:${nums[k]}`), { noidx: true, cls: c || {} });
  S("由左往右掃。新元素比堆疊頂大，堆疊頂的「下一個更大」就是它。", A("nums", nums), stp(), A("res", res));
  for (let i = 0; i < n; i++) {
    while (st.length && nums[st[st.length - 1]] < nums[i]) {
      const k = st[st.length - 1];
      S(`nums[${i}] = ${nums[i]} > 堆疊頂 nums[${k}] = ${nums[k]} → res[${k}] = ${nums[i]}，pop`, A("nums", nums, { cls: { [i]: "cur", [k]: "ok" } }), stp({ [st.length - 1]: "ok" }), A("res", res, { cls: { [k]: "mark" } }));
      res[k] = nums[i]; st.pop();
    }
    st.push(i);
    S(`push ${i}（值 ${nums[i]}），它還在等自己的「下一個更大」`, A("nums", nums, { cls: { [i]: "cur" } }), stp({ [st.length - 1]: "mark" }), A("res", res));
  }
  S("掃完後還在堆疊裡的元素，右邊沒有更大的 → 維持 −1。每個元素只進出堆疊一次，O(n)。", A("nums", nums), stp(), A("res", res, { cls: rg(0, n - 1, "ok") }));
};

const monoQueue = (S) => {
  const nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3, n = nums.length, dq = [], res = [];
  const dqp = (c) => A("deque（存索引，值由前到後遞減）", dq.map((j) => `${j}:${nums[j]}`), { noidx: true, cls: c || {}, ptr: dq.length ? ptr([0, "前"], [dq.length - 1, "後"]) : {} });
  const win = (i, extra) => Object.assign(rg(Math.max(0, i - k + 1), i, "win"), extra || {});
  S(`滑動視窗最大值，k = ${k}。deque 前端永遠是視窗內最大值的索引；比新元素小的舊元素不可能再當最大值，從後端丟掉。`, A("nums", nums), dqp(), A("res", res));
  for (let i = 0; i < n; i++) {
    if (dq.length && dq[0] <= i - k) {
      S(`i = ${i}：前端索引 ${dq[0]} 已經滑出視窗 [${i - k + 1}, ${i}] → 從前端 popleft`, A("nums", nums, { cls: win(i, { [dq[0]]: "bad" }), ptr: ptr([i, "i"]) }), dqp({ 0: "bad" }), A("res", res));
      dq.shift();
    }
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) {
      const j = dq[dq.length - 1];
      S(`nums[${i}] = ${nums[i]} ≥ 後端 nums[${j}] = ${nums[j]} → ${nums[j]} 比新來的小、又比較早離開視窗，不可能再當最大值，從後端 pop`, A("nums", nums, { cls: win(i, { [i]: "cur", [j]: "bad" }), ptr: ptr([i, "i"]) }), dqp({ [dq.length - 1]: "bad" }), A("res", res));
      dq.pop();
    }
    dq.push(i);
    if (i >= k - 1) {
      res.push(nums[dq[0]]);
      S(`push ${i}（值 ${nums[i]}）。視窗 [${i - k + 1}, ${i}] 的最大值 = 前端 nums[${dq[0]}] = ${nums[dq[0]]}`, A("nums", nums, { cls: win(i, { [i]: "cur", [dq[0]]: "ok" }), ptr: ptr([i, "i"]) }), dqp({ [dq.length - 1]: "mark", 0: "ok" }), A("res", res, { cls: { [res.length - 1]: "mark" } }));
    } else {
      S(`push ${i}（值 ${nums[i]}）。視窗還不滿 ${k} 個，先不記答案`, A("nums", nums, { cls: win(i, { [i]: "cur" }), ptr: ptr([i, "i"]) }), dqp({ [dq.length - 1]: "mark" }), A("res", res));
    }
  }
  S("完成。每個索引最多進、出 deque 各一次，均攤 O(n)；前端最大、後端最小，所以叫單調佇列。", A("nums", nums), A("res", res, { cls: rg(0, res.length - 1, "ok") }));
};

def("mono", "單調堆疊 / 單調佇列", () => (vi) => run(vi === 0 ? monoStack : monoQueue),
  { variants: ["單調堆疊：下一個更大元素", "單調佇列：滑動視窗最大值"] });

def("heap", "小頂堆：維持大小 k 找第 k 大", () => run((S) => {
  const nums = [5, 1, 9, 3, 7, 2, 8], k = 3, h = [];
  let done = -1;
  const view = (msg, cls) => {
    const t = heapTree(h, 300, 170);
    S(msg, G("小頂堆（父 ≤ 子）", t.nodes, t.edges, { ncls: cls || {}, w: 300, h: 170 }), A("heap 陣列", h, { cls: cls || {} }), A("輸入", nums, { cls: rg(0, done - 1, "dim", done >= 0 ? { [done]: "cur" } : {}) }), V({ k, "堆頂 = 目前第 k 大": h.length ? h[0] : "—" }));
  };
  view(`依序把數字放進小頂堆；堆的大小超過 k = ${k} 就 pop 掉最小的。最後堆頂就是第 ${k} 大。`);
  for (let x = 0; x < nums.length; x++) {
    done = x;
    h.push(nums[x]); let i = h.length - 1;
    view(`push ${nums[x]}：先放在最後（索引 ${i}）`, { [i]: "cur" });
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (h[p] <= h[i]) { view(`${h[i]} ≥ 父節點 ${h[p]} → 停止上浮`, { [i]: "ok" }); break; }
      view(`${h[i]} < 父節點 ${h[p]} → 和父節點交換（上浮）`, { [i]: "cur", [p]: "cmp" });
      [h[p], h[i]] = [h[i], h[p]]; i = p;
    }
    if (h.length > k) {
      const top = h[0];
      view(`大小 ${h.length} > k → pop 最小的 ${top}`, { 0: "bad" });
      const last = h.pop();
      if (h.length) {
        h[0] = last; i = 0;
        view(`把最後一個 ${last} 搬到堆頂，再往下沉`, { 0: "cur" });
        for (;;) {
          const l = 2 * i + 1, r = 2 * i + 2; let m = i;
          if (l < h.length && h[l] < h[m]) m = l;
          if (r < h.length && h[r] < h[m]) m = r;
          if (m === i) { view(`${h[i]} 不大於子節點 → 停止下沉`, { [i]: "ok" }); break; }
          view(`${h[i]} > 較小的子節點 ${h[m]} → 交換（下沉）`, { [i]: "cur", [m]: "cmp" });
          [h[m], h[i]] = [h[i], h[m]]; i = m;
        }
      }
    }
  }
  view(`完成：堆裡是最大的 ${k} 個數，堆頂 ${h[0]} 就是第 ${k} 大。時間 O(n log k)。`, { 0: "ok" });
}));

/* ========================= 二分搜尋與排序 ========================= */

def("bs", "二分搜尋：找第一個 ≥ target 的位置", () => run((S) => {
  const nums = [1, 3, 3, 5, 7, 8, 9, 11], target = 7, n = nums.length;
  let lo = 0, hi = n;
  const cls = (extra) => { const o = {}; nums.forEach((_, k) => { if (k < lo || k >= hi) o[k] = "dim"; }); return Object.assign(o, extra || {}); };
  S(`ok(i) = nums[i] ≥ ${target}。左邊全部 false、右邊全部 true，要找第一個 true。範圍 [lo, hi) = [0, ${n})。`, A("nums", nums, { cls: cls(), ptr: ptr([lo, "lo"]) }), V({ target, lo, hi }));
  while (lo < hi) {
    const mid = (lo + hi) >> 1, ok = nums[mid] >= target;
    S(`mid = ${mid}，nums[mid] = ${nums[mid]} ${ok ? "≥" : "<"} ${target} → ${ok ? "可行，答案在 mid 或更左：hi = mid" : "不可行，答案在右邊：lo = mid + 1"}`, A("nums", nums, { cls: cls({ [mid]: ok ? "ok" : "bad" }), ptr: ptr([lo, "lo"], [mid, "mid"], [hi < n ? hi : null, "hi"]) }), V({ target, lo, mid, hi }));
    ok ? (hi = mid) : (lo = mid + 1);
  }
  S(`lo = hi = ${lo} → 第一個 ≥ ${target} 的位置是 ${lo}。每次砍掉一半，O(log n)。`, A("nums", nums, { cls: { [lo]: "ok" }, ptr: ptr([lo, "lo hi"]) }), V({ lo, hi }));
}));

const quickSelect = (S) => {
  const a = [7, 2, 9, 4, 1, 8, 5], k = 2;
  const out = (l, r, extra) => { const o = {}; a.forEach((_, x) => { if (x < l || x > r) o[x] = "dim"; }); return Object.assign(o, extra || {}); };
  S(`找第 ${k + 1} 小（排序後索引 ${k}）。每次選最右邊當 pivot，分成「< pivot」和「≥ pivot」兩邊。`, A("a", a), V({ k }));
  let l = 0, r = a.length - 1;
  while (true) {
    if (l === r) { S(`範圍只剩一個元素 → 答案是 a[${l}] = ${a[l]}。平均 O(n)。`, A("a", a, { cls: out(l, r, { [l]: "ok" }) }), V({ k })); return; }
    const pv = a[r]; let i = l - 1;
    S(`範圍 [${l}, ${r}]，pivot = ${pv}`, A("a", a, { cls: out(l, r, { [r]: "mark" }), ptr: ptr([r, "pivot"]) }), V({ k, pivot: pv }));
    for (let j = l; j < r; j++) {
      if (a[j] < pv) {
        i++; [a[i], a[j]] = [a[j], a[i]];
        S(`${a[i]} < ${pv} → 換到左邊區（索引 ${i}）`, A("a", a, { cls: out(l, r, Object.assign(rg(l, i, "win"), { [i]: "ok", [r]: "mark" })), ptr: ptr([j, "j"], [r, "pivot"]) }), V({ k, pivot: pv }));
      } else {
        S(`${a[j]} ≥ ${pv} → 留在右邊`, A("a", a, { cls: out(l, r, Object.assign(i >= l ? rg(l, i, "win") : {}, { [j]: "cmp", [r]: "mark" })), ptr: ptr([j, "j"], [r, "pivot"]) }), V({ k, pivot: pv }));
      }
    }
    const p = i + 1; [a[p], a[r]] = [a[r], a[p]];
    const side = p === k ? "剛好就是答案！" : p > k ? `${k} < ${p} → 只找左邊 [${l}, ${p - 1}]` : `${k} > ${p} → 只找右邊 [${p + 1}, ${r}]`;
    S(`pivot ${pv} 放到索引 ${p}，它已經在最終位置。${side}`, A("a", a, { cls: out(l, r, { [p]: p === k ? "ok" : "mark" }) }), V({ k, "pivot 位置": p }));
    if (p === k) return;
    if (p > k) r = p - 1; else l = p + 1;
  }
};

const bucketSort = (S) => {
  const nums = [3, 1, 1, 2, 3, 1, 3, 3], k = 2, n = nums.length, cnt = new Map(), res = [];
  const bucket = Array.from({ length: n + 1 }, () => []);
  const cc = (hl) => C("Counter（值 → 次數）", [...cnt].map(([v, c]) => `${v} → ${c}`), { cls: hl != null ? { [[...cnt.keys()].indexOf(hl)]: "mark" } : {} });
  const bk = (cls, p) => A("bucket[次數] = 出現這麼多次的值", bucket.map((b) => (b.length ? b.join(",") : "·")), { cls: cls || {}, ptr: p || {}, wide: true });
  const rs = (cls) => C("res", res.map(String), { cls: cls || {} });
  const allDim = () => A("nums", nums, { cls: rg(0, n - 1, "dim") });
  S(`Top K Frequent：找出現最多次的 ${k} 個數。次數最多是 n = ${n}，所以開 n + 1 個桶、用「次數」當索引，就不必排序。`, A("nums", nums), cc(), bk(), rs());
  for (let i = 0; i < n; i++) {
    cnt.set(nums[i], (cnt.get(nums[i]) || 0) + 1);
    S(`第 1 步 計數：nums[${i}] = ${nums[i]} → 出現 ${cnt.get(nums[i])} 次`, A("nums", nums, { cls: rg(0, i - 1, "dim", { [i]: "cur" }) }), cc(nums[i]), bk(), rs());
  }
  for (const [v, c] of cnt) {
    bucket[c].push(v);
    S(`第 2 步 分桶：${v} 出現 ${c} 次 → 放進 bucket[${c}]`, allDim(), cc(v), bk({ [c]: "mark" }), rs());
  }
  for (let f = n; f >= 1 && res.length < k; f--) {
    if (!bucket[f].length) { S(`第 3 步 從次數最大的桶往回掃：bucket[${f}] 是空的 → 跳過`, allDim(), cc(), bk({ [f]: "dim" }, { [f]: "f" }), rs()); continue; }
    const before = res.length;
    for (const v of bucket[f]) if (res.length < k) res.push(v);
    S(`bucket[${f}] 有 ${bucket[f].join("、")} → 加進答案${res.length >= k ? `，湊滿 ${k} 個就停` : ""}`, allDim(), cc(), bk({ [f]: "ok" }, { [f]: "f" }), rs(rg(before, res.length - 1, "mark")));
  }
  S(`答案 [${res.join(", ")}]。計數、分桶、掃桶都是 O(n)，整體 O(n)，比排序的 O(n log n) 快。`, allDim(), cc(), bk(), rs(rg(0, res.length - 1, "ok")));
};

def("sort", "排序：Quick Select / Bucket Sort", () => (vi) => run(vi === 0 ? quickSelect : bucketSort),
  { variants: ["Quick Select：只往答案那一邊找", "Bucket Sort：Top K 高頻元素"] });

def("ordered", "有序集合：在視窗內找最接近的值", () => run((S) => {
  const nums = [8, 1, 5, 12, 6], K = 2, t = 1, sl = [];
  const lb = (x) => { let i = 0; while (i < sl.length && sl[i] < x) i++; return i; };
  S(`Contains Duplicate III：找索引差 ≤ ${K}、值差 ≤ ${t} 的兩個數。用 SortedList 維持最近 ${K} 個數。`, A("nums", nums), A("SortedList", sl), V({ k: K, t }));
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i], w = rg(Math.max(0, i - K), i - 1, "win", { [i]: "cur" });
    const j = lb(x - t);
    if (j < sl.length && sl[j] <= x + t) {
      S(`x = ${x}：bisect_left(${x - t}) 找到 ${sl[j]} ≤ x + t = ${x + t} → 找到了！`, A("nums", nums, { cls: w }), A("SortedList", sl, { cls: { [j]: "ok" }, ptr: ptr([j, "bisect"]) }), V({ x, "範圍": `[${x - t}, ${x + t}]` }));
      return;
    }
    S(`x = ${x}：第一個 ≥ ${x - t} 的是 ${j < sl.length ? sl[j] : "（沒有）"}${j < sl.length ? `，> ${x + t}，不符合` : ""}`, A("nums", nums, { cls: w }), A("SortedList", sl, { cls: j < sl.length ? { [j]: "bad" } : {}, ptr: ptr([j < sl.length ? j : null, "bisect"]) }), V({ x, "範圍": `[${x - t}, ${x + t}]` }));
    sl.splice(lb(x), 0, x);
    S(`把 ${x} 插進 SortedList（保持排序），O(log n)`, A("nums", nums, { cls: w }), A("SortedList", sl, { cls: { [sl.indexOf(x)]: "mark" } }), V({ x }));
    if (sl.length > K) {
      const old = nums[i - K]; sl.splice(sl.indexOf(old), 1);
      S(`視窗超過 ${K} 個 → 移除最舊的 nums[${i - K}] = ${old}`, A("nums", nums, { cls: rg(i - K + 1, i, "win", { [i - K]: "bad" }) }), A("SortedList", sl), V({ x }));
    }
  }
}));

/* ========================= 鏈結串列與設計 ========================= */

def("ll", "反轉鏈結串列", () => run((S) => {
  const ids = [1, 2, 3, 4], next = { 1: 2, 2: 3, 3: 4, 4: "N" };
  const nodes = [{ id: "P", t: "∅", x: 30, y: 70 }].concat(ids.map((v, k) => ({ id: v, x: 100 + k * 80, y: 70 })), [{ id: "N", t: "∅", x: 420, y: 70 }]);
  const view = (msg, prev, cur, nxt, chg) => {
    const edges = Object.keys(next).map((k) => ({ a: +k, b: next[k] === "N" ? "N" : next[k], d: true, c: +k === chg ? "hl" : "", bend: next[k] !== "N" && next[k] < +k ? 30 : 0 }));
    const nsub = {}, add = (id, l) => { if (id != null) nsub[id] = nsub[id] ? nsub[id] + " " + l : l; };
    add(prev, "prev"); add(cur, "cur"); add(nxt, "nxt");
    S(msg, G("鏈結串列", nodes, edges, { nsub, ncls: { [cur]: "cur", [prev]: "ok" }, w: 450, h: 130 }));
  };
  let prev = "P", cur = 1;
  view("prev = None、cur = head。每一步：存 nxt → 反轉 cur.next → prev、cur 往前。", prev, cur, null);
  while (cur !== "N") {
    const nxt = next[cur];
    view(`1. 先存 nxt = ${nxt === "N" ? "None" : nxt}（不然改完指標就找不到了）`, prev, cur, nxt);
    next[cur] = prev === "P" ? "P" : prev;
    view(`2. 反轉：${cur}.next 改指向 ${prev === "P" ? "None" : prev}`, prev, cur, nxt, cur);
    prev = cur; cur = nxt;
    view(`3. prev = ${prev}、cur = ${cur === "N" ? "None" : cur}`, prev, cur === "N" ? null : cur, null);
  }
  view("cur 是 None → 結束，prev 就是新的 head。", prev, null, null);
}));

def("design", "LRU Cache：Hash Map + 雙向鏈結串列", () => run((S) => {
  const cap = 3, list = [], ops = ["put 1", "put 2", "put 3", "get 1", "put 4", "get 2", "get 3"];
  const view = (msg, k, lc) => S(msg, C("操作", ops, { cls: rg(0, k - 1, "dim", { [k]: "cur" }) }), A("雙向鏈結串列（左 = 最近使用，右 = 最久沒用）", list, { noidx: true, cls: lc || {} }), C("Hash Map：key → 節點", list.map((x) => `${x} → 節點`)), V({ capacity: cap }));
  view("Hash Map 讓 get 是 O(1)；雙向鏈結串列讓「移到最前面」和「刪掉最後一個」也是 O(1)。", -1);
  ops.forEach((op, k) => {
    const [kind, sv] = op.split(" "), key = +sv, at = list.indexOf(key);
    if (kind === "get") {
      if (at < 0) { view(`get ${key}：Hash Map 裡沒有 → 回傳 −1`, k); return; }
      view(`get ${key}：Hash Map 找到節點`, k, { [at]: "cmp" });
      list.splice(at, 1); list.unshift(key);
      view(`把 ${key} 移到最前面（剛被使用）`, k, { 0: "mark" });
    } else {
      if (list.length === cap) {
        view(`put ${key}：容量已滿 → 刪掉最右邊（最久沒用）的 ${list[cap - 1]}`, k, { [cap - 1]: "bad" });
        list.pop();
      }
      list.unshift(key);
      view(`put ${key}：插到最前面，並存進 Hash Map`, k, { 0: "mark" });
    }
  });
  view("每個操作都只動到 Hash Map 和串列頭尾，全部 O(1)。", ops.length);
}));

/* ========================= 樹 ========================= */

def("tree", "DFS 後序：子樹回傳深度", () => run((S) => {
  const arr = [3, 9, 20, null, null, 15, 7], t = heapTree(arr, 320, 170), ncls = {}, nsub = {};
  const view = (msg) => S(msg, G("二元樹", t.nodes, t.edges, { ncls, nsub, w: 320, h: 170 }));
  view("maxDepth(node) = 1 + max(左子樹深度, 右子樹深度)。要先知道子樹的答案，所以是後序。");
  (function dfs(i) {
    if (i >= arr.length || arr[i] == null) return 0;
    ncls[i] = "cur"; view(`進入 ${arr[i]}，先問左右子樹`);
    ncls[i] = "mark";
    const L = dfs(2 * i + 1), R = dfs(2 * i + 2);
    ncls[i] = "cur";
    const d = 1 + Math.max(L, R);
    nsub[i] = `回傳 ${d}`;
    view(`${arr[i]}：左 = ${L}、右 = ${R} → 回傳 1 + max(${L}, ${R}) = ${d}`);
    ncls[i] = "ok";
    return d;
  })(0);
  view("根節點回傳的 3 就是整棵樹的最大深度。每個節點走一次，O(n)。");
}));

def("bst", "BST 中序遍歷 = 由小到大", () => run((S) => {
  const arr = [5, 3, 7, 2, 4, 6, 8], k = 3, t = heapTree(arr, 320, 170), ncls = {}, out = [];
  const view = (msg) => S(msg, G("BST", t.nodes, t.edges, { ncls, w: 320, h: 170 }), A("中序遍歷結果", out, { base: 1, cls: { [out.length - 1]: "mark" } }), V({ k }));
  view(`中序：左 → 根 → 右。BST 的中序是遞增序列，所以第 ${k} 個就是第 ${k} 小。`);
  let found = false;
  (function ino(i) {
    if (found || i >= arr.length || arr[i] == null) return;
    ncls[i] = "mark";
    ino(2 * i + 1);
    if (found) return;
    out.push(arr[i]); ncls[i] = "cur";
    if (out.length === k) { found = true; ncls[i] = "ok"; view(`處理 ${arr[i]}：第 ${k} 個 → 答案就是 ${arr[i]}，直接停止`); return; }
    view(`左子樹處理完，處理 ${arr[i]}（第 ${out.length} 小）`);
    ncls[i] = "dim";
    ino(2 * i + 2);
  })(0);
}));

def("treedp", "樹形 DP：二元樹最大路徑和", () => run((S) => {
  const arr = [-10, 9, 20, null, null, 15, 7], t = heapTree(arr, 320, 170), ncls = {}, nsub = {};
  let best = -Infinity;
  const view = (msg) => S(msg, G("二元樹", t.nodes, t.edges, { ncls, nsub, w: 320, h: 170 }), V({ best: show(best) }));
  view("每個節點：用「左鏈 + 自己 + 右鏈」更新全域 best；但往上只能回傳一條鏈。");
  (function dfs(i) {
    if (i >= arr.length || arr[i] == null) return 0;
    ncls[i] = "mark";
    const L = Math.max(dfs(2 * i + 1), 0), R = Math.max(dfs(2 * i + 2), 0);
    const through = arr[i] + L + R, up = through > best;
    best = Math.max(best, through);
    ncls[i] = "cur";
    nsub[i] = `回傳 ${arr[i] + Math.max(L, R)}`;
    view(`${arr[i]}：左鏈 ${L}、右鏈 ${R}（負的當 0）。經過它的路徑 = ${through}${up ? ` → 更新 best = ${best}` : ""}；往上回傳 ${arr[i]} + max(${L}, ${R}) = ${arr[i] + Math.max(L, R)}`);
    ncls[i] = "ok";
    return arr[i] + Math.max(L, R);
  })(0);
  view(`最大路徑和 = ${best}（15 → 20 → 7）。回傳值 ≠ 答案：答案另外記在 best。`);
}));

def("trie", "Trie：插入與搜尋", () => run((S) => {
  const words = ["cat", "car", "dog"];
  const root = { id: "", t: "·", kids: {}, end: false };
  const all = {};
  // 先建出最終結構來排版
  const build = (n, w) => { for (const c of w) { n.kids[c] = n.kids[c] || { id: n.id + c, t: c, kids: {}, end: false }; n = n.kids[c]; } };
  words.forEach((w) => build(root, w));
  const lay = tidy(root, (n) => Object.values(n.kids), 340, 200);
  lay.nodes.forEach((n) => (all[n.id] = n));
  const have = new Set([""]), end = new Set();
  const view = (msg, path, cls) => {
    const nodes = lay.nodes.filter((n) => have.has(n.id)).map((n) => Object.assign({}, n, { t: n.id === "" ? "根" : n.t }));
    const edges = lay.edges.filter((e) => have.has(e.b));
    const ncls = {}; end.forEach((id) => (ncls[id] = "end"));
    (path || []).forEach((id) => (ncls[id] = (end.has(id) ? "end " : "") + (cls || "cur")));
    S(msg, G("Trie（雙圈 = 單字結尾）", nodes, edges, { ncls, w: 340, h: 200, r: 14 }));
  };
  view("每個節點代表一個字元，從 root 往下走的路徑就是前綴。");
  for (const w of words) {
    let id = ""; const path = [""];
    for (const c of w) {
      const nid = id + c, isNew = !have.has(nid);
      have.add(nid); id = nid; path.push(id);
      view(`insert "${w}"：'${c}' ${isNew ? "不存在 → 建新節點" : "已存在 → 沿用"}`, path);
    }
    end.add(id);
    view(`"${w}" 的最後一個節點標記 is_end = True`, path, "ok");
  }
  const query = (w, prefix) => {
    let id = ""; const path = [""];
    for (const c of w) {
      if (!have.has(id + c)) { view(`${prefix ? "startsWith" : "search"}("${w}")：找不到 '${c}' → False`, path, "bad"); return; }
      id += c; path.push(id);
      view(`${prefix ? "startsWith" : "search"}("${w}")：走到 '${c}'`, path, "cmp");
    }
    const ok = prefix || end.has(id);
    view(`${prefix ? "startsWith" : "search"}("${w}")：${prefix ? "整個前綴都走得到 → True" : ok ? "走完且 is_end = True → True" : "走完了，但最後一個節點不是單字結尾 → False"}`, path, ok ? "ok" : "bad");
  };
  query("car", false); query("ca", false); query("do", true);
}));

def("seg", "樹狀陣列 BIT：i & −i 決定怎麼跳", () => run((S) => {
  const nums = [3, 2, -1, 6, 5, 4, -3, 3], n = nums.length, tree = Array(n).fill(0);
  const low = (i) => i & -i;
  for (let i = 1; i <= n; i++) for (let j = i; j <= n; j += low(j)) tree[j - 1] += nums[i - 1];
  const bin = (i) => i.toString(2).padStart(4, "0");
  const view = (msg, ti, extra, vars) => S(msg, A("nums（索引從 1 開始）", nums, { base: 1, cls: ti ? rg(ti - low(ti), ti - 1, "win") : {} }), A("tree", tree, { base: 1, cls: Object.assign(ti ? { [ti - 1]: "cur" } : {}, extra || {}) }), V(vars || {}));
  view("tree[i] 負責 nums 的 (i − lowbit(i), i] 這一段，lowbit(i) = i & −i。");
  [8, 6, 5, 4].forEach((i) => view(`tree[${i}]：i = ${bin(i)}，lowbit = ${low(i)} → 負責 nums[${i - low(i) + 1}..${i}]，和 = ${tree[i - 1]}`, i, {}, { i: `${i} (${bin(i)})`, "i & −i": low(i) }));
  const d = 2;
  for (let i = 3; i <= n; i += low(i)) {
    tree[i - 1] += d;
    view(`update(3, +${d})：tree[${i}] += ${d}，下一個 i = ${i} + ${low(i)} = ${i + low(i)}`, i, { [i - 1]: "mark" }, { i: `${i} (${bin(i)})`, "i & −i": low(i) });
  }
  nums[2] += d;
  let s = 0; const used = {};
  for (let i = 7; i > 0; i -= low(i)) {
    s += tree[i - 1]; used[i - 1] = "ok";
    view(`query(7)：加上 tree[${i}] = ${tree[i - 1]} → sum = ${s}，下一個 i = ${i} − ${low(i)} = ${i - low(i)}`, i, used, { i: `${i} (${bin(i)})`, "i & −i": low(i), sum: s });
  }
  view(`query(7) = ${s}：只加了 ${Object.keys(used).length} 格，O(log n)。區間和 [l, r] = query(r) − query(l − 1)。`, null, used, { sum: s });
}));

/* ========================= 圖 ========================= */

def("graph", "Grid DFS：數島嶼", () => run((S) => {
  const g = [[1, 1, 0, 0, 1], [1, 0, 0, 1, 1], [0, 0, 1, 0, 0], [1, 0, 1, 1, 0]];
  const R = g.length, Cn = g[0].length, mark = g.map((r) => r.map(() => 0));
  let islands = 0;
  const view = (msg, cur) => {
    const cls = {}, rows = g.map((row, r) => row.map((v, c) => { cls[`${r},${c}`] = mark[r][c] ? "i" + (((mark[r][c] - 1) % 4) + 1) : v ? "land" : "water"; return mark[r][c] ? `#${mark[r][c]}` : v; }));
    if (cur) cls[cur] = "cur";
    S(msg, T("grid（1 = 陸地）", rows, { cls }), V({ islands }));
  };
  view("掃過每一格：遇到還沒走過的陸地，島嶼數 +1，並用 DFS 把整座島標記起來。");
  const dfs = (r, c) => {
    if (r < 0 || c < 0 || r >= R || c >= Cn || !g[r][c] || mark[r][c]) return;
    mark[r][c] = islands;
    view(`DFS 走到 (${r}, ${c})，標記為第 ${islands} 座島，再往上下左右走`, `${r},${c}`);
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  };
  for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) if (g[r][c] && !mark[r][c]) {
    islands++;
    view(`(${r}, ${c}) 是沒走過的陸地 → 第 ${islands} 座島`, `${r},${c}`);
    dfs(r, c);
  }
  view(`完成：共 ${islands} 座島。每格只處理一次，O(R × C)。`);
}));

def("bfs", "多源 BFS：橘子腐爛", () => run((S) => {
  const g = [[2, 1, 1], [1, 1, 0], [0, 1, 1]], R = 3, Cn = 3;
  const t = g.map((r) => r.map((v) => (v === 2 ? 0 : null)));
  let q = []; g.forEach((row, r) => row.forEach((v, c) => { if (v === 2) q.push([r, c]); }));
  const view = (msg, front, level) => {
    const cls = {}, rows = g.map((row, r) => row.map((v, c) => {
      const k = `${r},${c}`;
      if (v === 0) { cls[k] = "water"; return ""; }
      if (t[r][c] == null) { cls[k] = "land"; return "🍊"; }
      cls[k] = t[r][c] === level ? "mark" : "bad"; return `${t[r][c]} 分`;
    }));
    (front || []).forEach(([r, c]) => (cls[`${r},${c}`] = "cur"));
    S(msg, T("grid（數字 = 第幾分鐘爛掉）", rows, { cls }), A("queue（這一層）", (front || []).map(([r, c]) => `(${r},${c})`), { noidx: true }));
  };
  view("所有爛橘子一起當起點放進 queue（多源 BFS）。每處理完一層，時間 +1。", q, 0);
  let minute = 0;
  while (q.length) {
    const nq = [];
    for (const [r, c] of q) for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nc >= 0 && nr < R && nc < Cn && g[nr][nc] === 1 && t[nr][nc] == null) { t[nr][nc] = minute + 1; nq.push([nr, nc]); }
    }
    if (!nq.length) break;
    minute++;
    view(`第 ${minute} 分鐘：上一層的鄰居新鮮橘子全部爛掉，成為下一層`, nq, minute);
    q = nq;
  }
  view(`queue 空了 → 全部爛掉需要 ${minute} 分鐘。BFS 第一次到達就是最短時間。`, [], -1);
}));

def("topo", "拓撲排序（Kahn）：不斷拿掉入度 0 的點", () => run((S) => {
  const P = { 0: [40, 110], 1: [140, 45], 2: [140, 175], 3: [240, 110], 4: [340, 110], 5: [240, 195] };
  const E = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [5, 4]];
  const nodes = Object.keys(P).map((k) => ({ id: +k, x: P[k][0], y: P[k][1] }));
  const indeg = Array(6).fill(0); E.forEach(([, b]) => indeg[b]++);
  const done = new Set(), ecls = {};
  const view = (msg, cur, q, order, hl) => {
    const ncls = {}, nsub = {};
    nodes.forEach((n) => { nsub[n.id] = `入度 ${indeg[n.id]}`; if (done.has(n.id)) ncls[n.id] = "dim"; else if (q.includes(n.id)) ncls[n.id] = "mark"; });
    if (cur != null) ncls[cur] = "cur";
    const edges = E.map(([a, b], k) => ({ a, b, d: true, c: k === hl ? "hl" : done.has(a) ? "dim" : "" }));
    const icls = {}; done.forEach((x) => (icls[x] = "dim"));
    if (hl != null) icls[E[hl][1]] = indeg[E[hl][1]] === 0 ? "ok" : "mark";
    S(msg, G("先修關係（a → b：先 a 後 b）", nodes, edges, { ncls, nsub, w: 380, h: 225 }), A("indeg（每個點的入度）", indeg, { cls: icls }), A("queue（入度 0）", q, { noidx: true }), A("順序", order));
  };
  let q = [0, 1, 2, 3, 4, 5].filter((i) => indeg[i] === 0); const order = [];
  view("先算每個點的入度，入度 0 的點（沒有前置條件）放進 queue。", null, q, order);
  while (q.length) {
    const u = q.shift(); order.push(u);
    view(`取出 ${u}，加進順序`, u, q, order);
    E.forEach(([a, b], k) => {
      if (a !== u) return;
      indeg[b]--;
      if (indeg[b] === 0) q.push(b);
      view(`拿掉邊 ${u} → ${b}：${b} 的入度變成 ${indeg[b]}${indeg[b] === 0 ? " → 放進 queue" : ""}`, u, q, order, k);
    });
    done.add(u);
  }
  view(`順序長度 = ${order.length} = 點數 → 沒有環，可以完成。若有環，環上的點入度永遠不會變 0。`, null, q, order);
}));

def("uf", "並查集：合併與找環", () => run((S) => {
  const P = [[50, 55], [160, 55], [270, 55], [50, 170], [160, 170], [270, 170]];
  const nodes = P.map(([x, y], i) => ({ id: i, x, y }));
  const parent = [0, 1, 2, 3, 4, 5], E = [[0, 1], [1, 2], [3, 4], [2, 0], [4, 5], [1, 4]];
  const view = (msg, k, ncls, cand) => {
    const edges = parent.map((p, i) => (p !== i ? { a: i, b: p, d: true, c: "hl", bend: Math.abs(P[i][0] - P[p][0]) > 150 && P[i][1] === P[p][1] ? 35 : 0 } : null)).filter(Boolean);
    if (cand) edges.push({ a: cand[0], b: cand[1], c: "cand " + (cand[2] || ""), bend: Math.abs(P[cand[0]][0] - P[cand[1]][0]) > 150 && P[cand[0]][1] === P[cand[1]][1] ? -30 * Math.sign(P[cand[1]][0] - P[cand[0]][0]) : 0 }); // 往上彎，避開往下彎的 parent 箭頭
    const nsub = {}; parent.forEach((p, i) => { if (p === i) nsub[i] = "根"; });
    S(msg, G("箭頭 = 指向 parent；虛線 = 正在處理的邊", nodes, edges, { ncls: ncls || {}, nsub, w: 320, h: 215 }), A("parent", parent), C("邊", E.map(([a, b]) => `${a}-${b}`), { cls: rg(0, k - 1, "dim", { [k]: "cur" }) }));
  };
  const find = (x) => { if (parent[x] !== x) parent[x] = find(parent[x]); return parent[x]; };
  view("一開始每個點自己一組，parent[i] = i。依序處理每條邊。", -1);
  E.forEach(([a, b], k) => {
    const ra = find(a), rb = find(b);
    if (ra === rb) {
      view(`邊 ${a}-${b}：find(${a}) = find(${b}) = ${ra}，本來就連通 → 這條邊造成環！（find 時順便路徑壓縮）`, k, { [a]: "bad", [b]: "bad", [ra]: "cmp" }, [a, b, "bad"]);
    } else {
      view(`邊 ${a}-${b}：find(${a}) = ${ra}、find(${b}) = ${rb}，不同組`, k, { [ra]: "cmp", [rb]: "cmp" }, [a, b]);
      parent[ra] = rb;
      view(`union：parent[${ra}] = ${rb}，兩組合併`, k, { [ra]: "ok", [rb]: "ok" });
    }
  });
  view("全部處理完。路徑壓縮讓之後的 find 幾乎是 O(1)。", E.length);
}));

const dijkstra = (S) => {
  const P = { A: [40, 110], B: [160, 40], C: [160, 180], D: [280, 110], E: [390, 110] };
  const E = [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 1], ["C", "D", 5], ["D", "E", 3]];
  const nodes = Object.keys(P).map((k) => ({ id: k, x: P[k][0], y: P[k][1] }));
  const dist = { A: 0 }, done = new Set(); let pq = [[0, "A"]];
  const adj = {}; E.forEach(([a, b, w], k) => { (adj[a] = adj[a] || []).push([b, w, k]); (adj[b] = adj[b] || []).push([a, w, k]); });
  const view = (msg, cur, hl, hlc) => {
    const ncls = {}, nsub = {};
    nodes.forEach((n) => { nsub[n.id] = `dist ${dist[n.id] ?? INF}`; if (done.has(n.id)) ncls[n.id] = "ok"; });
    if (cur) ncls[cur] = "cur";
    const edges = E.map(([a, b, w], k) => ({ a, b, w, c: k === hl ? hlc || "hl" : "" }));
    const keys = Object.keys(P), tcls = {};
    keys.forEach((x, i) => { if (done.has(x)) { tcls[`0,${i}`] = "ok"; tcls[`1,${i}`] = "ok"; } });
    if (cur) tcls[`0,${keys.indexOf(cur)}`] = "cur";
    if (hl != null) { const v = E[hl][0] === cur ? E[hl][1] : E[hl][0]; tcls[`0,${keys.indexOf(v)}`] = hlc === "ok" ? "mark" : "bad"; }
    S(msg, G("加權無向圖", nodes, edges, { ncls, nsub, w: 430, h: 220 }),
      T("dist（起點到各點目前已知的最短距離）", [keys.map((x) => show(dist[x] ?? Infinity)), keys.map((x) => (done.has(x) ? "✓" : ""))], { ch: keys, rh: ["dist", "已確定"], cls: tcls }),
      C("最小堆 (dist, 點)", pq.slice().sort((x, y) => x[0] - y[0]).map(([d, u]) => `(${d}, ${u})`), { cls: { 0: "cur" } }));
  };
  view("dist[A] = 0，其他 ∞。每次從最小堆拿出目前最近的點，它的距離就確定了。");
  while (pq.length) {
    pq.sort((x, y) => x[0] - y[0]);
    const [d, u] = pq.shift();
    if (d > dist[u]) { view(`取出 (${d}, ${u})：比已知的 dist[${u}] = ${dist[u]} 大，是舊資料 → 跳過`, u); continue; }
    done.add(u);
    view(`取出 (${d}, ${u})：${u} 的最短距離確定是 ${d}`, u);
    for (const [v, w, k] of adj[u]) {
      if (done.has(v)) continue;
      const nd = d + w;
      if (nd < (dist[v] ?? Infinity)) {
        const old = dist[v] ?? INF; dist[v] = nd; pq.push([nd, v]);
        view(`鬆弛 ${u} → ${v}：${d} + ${w} = ${nd} < ${old} → 更新 dist[${v}] = ${nd}，放進堆`, u, k, "ok");
      } else {
        view(`鬆弛 ${u} → ${v}：${d} + ${w} = ${nd} ≥ ${dist[v]} → 不更新`, u, k, "bad");
      }
    }
  }
  view("堆空了 → 全部點的最短距離都確定。時間 O(E log V)。");
};

const bellmanFord = (S) => {
  const P = { A: [40, 110], B: [160, 40], C: [160, 180], D: [280, 110], E: [390, 110] };
  const E = [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 1], ["C", "D", 5], ["D", "E", 3]];
  const keys = Object.keys(P), K = 3;
  const nodes = keys.map((k) => ({ id: k, x: P[k][0], y: P[k][1] }));
  const dist = {}; keys.forEach((k) => (dist[k] = k === "A" ? 0 : Infinity));
  const view = (msg, prev, round, hl, hlc, tcls) => {
    const nsub = {}, ncls = {};
    keys.forEach((k) => (nsub[k] = `dist ${show(dist[k])}`));
    if (hl != null) { ncls[E[hl][0]] = "cmp"; ncls[E[hl][1]] = "cur"; }
    const edges = E.map(([a, b, w], i) => ({ a, b, w, d: true, c: i === hl ? hlc || "hl" : "" }));
    S(msg, G("有向加權圖（求 A → E，最多 3 條邊）", nodes, edges, { ncls, nsub, w: 430, h: 220 }),
      T("dist 表", [keys.map((k) => show(prev[k])), keys.map((k) => show(dist[k]))], { ch: keys, rh: ["prev（上一輪）", "cur（這一輪）"], cls: tcls || {} }),
      V({ 第幾輪: round, "最多邊數 k": K }));
  };
  view(`dist[A] = 0，其他 ∞。每一輪把「所有邊」都鬆弛一次；跑 k = ${K} 輪，就得到「最多用 ${K} 條邊」的最短距離。`, dist, 0);
  for (let r = 1; r <= K; r++) {
    const prev = Object.assign({}, dist);
    view(`第 ${r} 輪：先複製 prev = dist，這輪只拿 prev 去更新。否則同一輪可能連走好幾條邊，超過步數限制。`, prev, r);
    E.forEach(([u, v, w], i) => {
      const iu = keys.indexOf(u), iv = keys.indexOf(v);
      if (prev[u] === Infinity) { view(`邊 ${u} → ${v}：prev[${u}] = ∞（${r - 1} 條邊內到不了 ${u}）→ 跳過`, prev, r, i, "bad", { [`0,${iu}`]: "bad" }); return; }
      const nd = prev[u] + w;
      if (nd < dist[v]) {
        const old = dist[v]; dist[v] = nd;
        view(`邊 ${u} → ${v}（${w}）：prev[${u}] + ${w} = ${nd} < ${show(old)} → cur[${v}] = ${nd}`, prev, r, i, "ok", { [`0,${iu}`]: "cmp", [`1,${iv}`]: "mark" });
      } else {
        view(`邊 ${u} → ${v}（${w}）：prev[${u}] + ${w} = ${nd} ≥ ${show(dist[v])} → 不更新`, prev, r, i, "bad", { [`0,${iu}`]: "cmp", [`1,${iv}`]: "bad" });
      }
    });
  }
  view(`跑完 ${K} 輪：最多 ${K} 條邊時 dist[E] = ${dist.E}（A→B→D→E）。不限步數的最短路是 7（A→C→B→D→E，要 4 條邊）。一般最短路跑 V − 1 輪即可；第 V 輪還能更新就代表有負環。時間 O(k·E)。`, dist, K, null, null, { [`1,${keys.indexOf("E")}`]: "ok" });
};

def("sp", "加權最短路徑：Dijkstra / Bellman-Ford", () => (vi) => run(vi === 0 ? dijkstra : bellmanFord),
  { variants: ["Dijkstra：每次確定最近的點", "Bellman-Ford：最多 k 條邊的最短路"] });

const kruskal = (S) => {
  const P = { A: [50, 60], B: [210, 40], C: [130, 175], D: [300, 170], E: [390, 70] };
  const E = [["A", "B", 1], ["C", "D", 2], ["A", "C", 3], ["B", "C", 4], ["B", "D", 5], ["D", "E", 6], ["C", "E", 7]];
  const nodes = Object.keys(P).map((k) => ({ id: k, x: P[k][0], y: P[k][1] }));
  const parent = {}; Object.keys(P).forEach((k) => (parent[k] = k));
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const root = (x) => (parent[x] === x ? x : root(parent[x]));
  const st = E.map(() => "");
  let total = 0;
  const view = (msg, k, pcls) => {
    const edges = E.map(([a, b, w], i) => ({ a, b, w, c: i === k ? (st[i] || "hl") : st[i] }));
    const keys = Object.keys(P), groups = {}; keys.forEach((x) => (groups[root(x)] = (groups[root(x)] || "") + x));
    S(msg, G("加權無向圖（綠 = 選進 MST）", nodes, edges, { w: 430, h: 215 }),
      T("parent（並查集，parent[x] = x 的是組長）", [keys.map((x) => parent[x])], { ch: keys, rh: ["parent"], cls: pcls || {} }), C("邊（已依權重排序）", E.map(([a, b, w]) => `${a}${b}:${w}`), { cls: Object.assign({}, ...st.map((s, i) => ({ [i]: s === "ok" ? "ok" : s === "bad" ? "bad" : i === k ? "cur" : "" }))) }), C("目前的連通組", Object.values(groups)), V({ total }));
  };
  view("邊依權重由小到大排序，一條一條看：兩端不在同一組才選（用並查集判斷）。");
  let used = 0;
  for (let i = 0; i < E.length && used < 4; i++) {
    const [a, b, w] = E[i], ra = find(a), rb = find(b);
    const ci = (x) => `0,${Object.keys(P).indexOf(x)}`;
    if (ra !== rb) { parent[ra] = rb; st[i] = "ok"; total += w; used++; view(`${a}${b}（${w}）：find(${a}) = ${ra}、find(${b}) = ${rb}，不同組 → 選它，parent[${ra}] = ${rb}，total = ${total}`, i, { [ci(ra)]: "mark" }); }
    else { st[i] = "bad"; view(`${a}${b}（${w}）：find(${a}) = find(${b}) = ${ra}，已經連通，選了會成環 → 跳過`, i, { [ci(ra)]: "bad" }); }
  }
  view(`已選 ${used} = n − 1 條邊 → 完成，最小總成本 = ${total}。`);
};

const prim = (S) => {
  const P = { A: [50, 60], B: [210, 40], C: [130, 175], D: [300, 170], E: [390, 70] };
  const E = [["A", "B", 1], ["C", "D", 2], ["A", "C", 3], ["B", "C", 4], ["B", "D", 5], ["D", "E", 6], ["C", "E", 7]];
  const n = Object.keys(P).length, nodes = Object.keys(P).map((k) => ({ id: k, x: P[k][0], y: P[k][1] }));
  const adj = {}; E.forEach(([a, b, w], i) => { (adj[a] = adj[a] || []).push([b, w, i]); (adj[b] = adj[b] || []).push([a, w, i]); });
  // heap 裡是 (成本, 點)；第三個值只用來在圖上標出「是哪條邊帶來的」，程式碼裡不需要
  const visited = new Set(), st = E.map(() => ""); let heap = [[0, "A", -1]], total = 0;
  const order = () => heap.sort((x, y) => x[0] - y[0] || (x[1] < y[1] ? -1 : 1)); // 和 Python heapq 一樣：成本相同時比點
  const view = (msg, k, hcls) => {
    order();
    const cand = new Set(heap.map((x) => x[2])), ncls = {};
    visited.forEach((x) => (ncls[x] = "ok"));
    const edges = E.map(([a, b, w], i) => ({ a, b, w, c: i === k ? st[i] || "hl" : st[i] || (cand.has(i) ? "cand" : "") }));
    S(msg, G("加權無向圖（綠 = 已接進樹，虛線 = heap 裡的候選）", nodes, edges, { ncls, w: 430, h: 215 }),
      C("heap（成本, 點）", heap.map(([w, v]) => `(${w}, ${v})`), { cls: hcls || { 0: "cur" } }),
      C("visited", [...visited]), V({ total }));
  };
  view("Prim：heap = [(0, A)]，從 A 出發。每次 pop 出成本最小的 (w, u)：u 已在 visited 就跳過，否則把它接進樹，再把它通往樹外的點 push 進 heap。");
  while (visited.size < n) {
    order();
    const [w, u, i] = heap.shift();
    if (visited.has(u)) {
      if (i >= 0) st[i] = "bad";
      view(`pop (${w}, ${u})：${u} 已經在 visited → 舊資料，跳過（它已經用更便宜的邊接進來了）`, i, {});
      continue;
    }
    visited.add(u); total += w;
    if (i >= 0) st[i] = "ok";
    const pushed = [];
    for (const [v, wv, j] of adj[u]) if (!visited.has(v)) { heap.push([wv, v, j]); pushed.push(`(${wv}, ${v})`); }
    view(`pop (${w}, ${u})：${u} 還沒拜訪 → 加進 visited，total += ${w} = ${total}${i >= 0 ? `（經由邊 ${E[i][0]}${E[i][1]}）` : ""}${pushed.length ? `；push ${pushed.join("、")}` : ""}`, i, {});
  }
  view(`visited 有 ${n} 個點 → 完成，最小總成本 = ${total}（和 Kruskal 一樣）。heap 裡剩下的不用管。時間 O(E log V)，稠密圖（邊很多）適合 Prim，稀疏圖用 Kruskal 好寫。`);
};

def("mst", "最小生成樹：Kruskal / Prim", () => (vi) => run(vi === 0 ? kruskal : prim),
  { variants: ["Kruskal：從最便宜的邊開始挑", "Prim：從一個點用最小堆往外長"] });

const hierholzer = (S) => {
  const P = { A: [60, 110], B: [190, 40], C: [190, 180], D: [330, 110] };
  const E = [["A", "B"], ["B", "C"], ["C", "A"], ["A", "D"]];
  const nodes = Object.keys(P).map((k) => ({ id: k, x: P[k][0], y: P[k][1] }));
  const adj = { A: [0, 3], B: [1], C: [2], D: [] }; // 存邊的索引；pop() 先拿最後一個，所以 A 會先走 A → D
  const used = new Set(), stack = [], path = [];
  const view = (msg, cur, hl) => {
    const edges = E.map(([a, b], k) => ({ a, b, d: true, c: k === hl ? "hl" : used.has(k) ? "ok" : "" }));
    const ks = Object.keys(P);
    S(msg, G("有向圖（綠 = 已走過的邊）", nodes, edges, { ncls: cur ? { [cur]: "cur" } : {}, w: 380, h: 220 }),
      T("adj（還沒走的出邊，pop() 從最右邊拿）", ks.map((u) => [adj[u].map((k) => E[k][1]).join(", ") || "（空）"]), { rh: ks, ch: ["鄰居"], cls: cur ? { [`${ks.indexOf(cur)},0`]: "cur" } : {} }),
      A("遞迴堆疊", stack, { noidx: true }), A("path（後序加入）", path, { noidx: true }));
  };
  view("從 A 出發。邊走邊刪邊；走到沒路時，才把點加進 path。最後 path 反轉就是答案。");
  (function dfs(u) {
    stack.push(u);
    view(`進入 ${u}`, u);
    while (adj[u].length) {
      const k = adj[u].pop(); used.add(k);
      view(`從 ${u} 走邊 ${E[k][0]} → ${E[k][1]}，這條邊用掉了`, u, k);
      dfs(E[k][1]);
      view(`回到 ${u}，看還有沒有沒走的邊`, u);
    }
    path.push(u); stack.pop();
    view(`${u} 沒有邊可以走了 → 加進 path`, u);
  })("A");
  view(`反轉 path：${path.slice().reverse().join(" → ")}。先走進死路 D 也沒關係，後序加入會把它排到最後。`);
};

const tarjan = (S) => {
  const P = { 0: [40, 50], 1: [140, 115], 2: [40, 180], 3: [250, 115], 4: [340, 50], 5: [340, 180], 6: [430, 50] };
  const E = [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 5], [5, 3], [4, 6]];
  const nodes = Object.keys(P).map((k) => ({ id: +k, x: P[k][0], y: P[k][1] }));
  const adj = {}; E.forEach(([a, b], i) => { (adj[a] = adj[a] || []).push([b, i]); (adj[b] = adj[b] || []).push([a, i]); });
  const disc = {}, low = {}, ec = E.map(() => ""), stack = [], bridges = []; let t = 0;
  const view = (msg, cur, hl) => {
    const ncls = {}, nsub = {};
    nodes.forEach((n) => { if (disc[n.id] != null) { ncls[n.id] = "ok"; nsub[n.id] = `${disc[n.id]} / ${low[n.id]}`; } });
    if (cur != null) ncls[cur] = "cur";
    const edges = E.map(([a, b], i) => ({ a, b, c: i === hl && !ec[i] ? "hl" : ec[i] }));
    const ids = nodes.map((n) => n.id), tcls = {};
    if (cur != null) { tcls[`0,${ids.indexOf(cur)}`] = "cur"; tcls[`1,${ids.indexOf(cur)}`] = "cur"; }
    S(msg, G("無向圖（點下方 = disc / low；綠 = 樹邊、虛線 = 回邊、紅虛線 = 橋）", nodes, edges, { ncls, nsub, w: 470, h: 225 }),
      T("disc / low", [ids.map((x) => disc[x] ?? ""), ids.map((x) => low[x] ?? "")], { ch: ids.map(String), rh: ["disc（拜訪順序）", "low（最早能繞回的 disc）"], cls: tcls }),
      A("遞迴堆疊", stack, { noidx: true }), C("找到的橋", bridges));
  };
  view("Tarjan 找橋：disc[u] = 第幾個被拜訪，low[u] = u 的子樹靠「一條回邊」最早能回到的 disc。子節點 v 的 low[v] > disc[u]，代表 v 回不到 u 之上 → u-v 是橋。");
  (function dfs(u, pe) {
    disc[u] = low[u] = t++; stack.push(u);
    view(`進入 ${u}：disc = low = ${disc[u]}`, u);
    for (const [v, ei] of adj[u]) {
      if (ei === pe || ec[ei]) continue; // 來時的邊、或另一端已經處理過的回邊
      if (disc[v] == null) {
        ec[ei] = "ok";
        view(`${u} → ${v}：${v} 還沒拜訪 → 樹邊，往下 DFS`, u, ei);
        dfs(v, ei);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) {
          ec[ei] = "bad"; bridges.push(`${u}-${v}`);
          view(`回到 ${u}：low[${v}] = ${low[v]} > disc[${u}] = ${disc[u]} → ${v} 的子樹繞不回 ${u} 或更早的點 → ${u}-${v} 是橋！`, u, ei);
        } else {
          view(`回到 ${u}：low[${u}] = min(low[${u}], low[${v}]) = ${low[u]}；low[${v}] = ${low[v]} ≤ disc[${u}] = ${disc[u]} → 不是橋`, u, ei);
        }
      } else {
        ec[ei] = "cand"; const old = low[u];
        low[u] = Math.min(low[u], disc[v]);
        view(`${u} → ${v}：${v} 已經拜訪過 → 回邊。low[${u}] = min(${old}, disc[${v}] = ${disc[v]}) = ${low[u]}`, u, ei);
      }
    }
    stack.pop();
  })(0, -1);
  view(`DFS 結束，橋是 ${bridges.join("、")}：拿掉任一條圖就斷開。環上的邊都有回邊繞過去，所以不是橋。時間 O(V + E)。`);
};

def("advgraph", "進階圖論：Euler Path / Tarjan", () => (vi) => run(vi === 0 ? hierholzer : tarjan),
  { variants: ["Euler Path（Hierholzer）：每條邊恰好走一次", "Tarjan：找橋（關鍵連線）"] });

/* ========================= 搜尋與分治 ========================= */

def("bt", "回溯：列出所有子集", () => run((S) => {
  const nums = [1, 2, 3];
  const mk = (path, start) => ({ id: path.join(",") || "∅", t: path.length ? path[path.length - 1] : "∅", path, start, kids: [] });
  const root = mk([], 0);
  (function grow(n) { for (let i = n.start; i < nums.length; i++) { const k = mk(n.path.concat(nums[i]), i + 1); n.kids.push(k); grow(k); } })(root);
  const lay = tidy(root, (n) => n.kids, 360, 210);
  const seen = new Set(), got = new Set(), res = [];
  const view = (msg, curPath) => {
    const onPath = new Set(); for (let i = 0; i <= curPath.length; i++) onPath.add(curPath.slice(0, i).join(",") || "∅");
    const ncls = {};
    lay.nodes.forEach((n) => { if (got.has(n.id)) ncls[n.id] = "ok"; if (onPath.has(n.id)) ncls[n.id] = "mark"; });
    ncls[curPath.join(",") || "∅"] = "cur";
    const nodes = lay.nodes.filter((n) => seen.has(n.id));
    S(msg, G("遞迴樹（節點 = 最後選的數）", nodes, lay.edges.filter((e) => seen.has(e.b)), { ncls, w: 360, h: 210, r: 14 }), A("path", curPath, { noidx: true }), C("res", res.map((r) => `[${r}]`)));
  };
  const path = [];
  (function bt(start) {
    const id = path.join(",") || "∅"; seen.add(id); got.add(id); res.push(path.slice());
    view(`path = [${path}] 是一個子集 → 收集。接著從索引 ${start} 開始選下一個`, path.slice());
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      bt(i + 1);
      path.pop();
      view(`撤銷選擇：pop ${nums[i]}，path 回到 [${path}]`, path.slice());
    }
  })(0);
  view(`完成：共 ${res.length} = 2³ 個子集。用 start 保證只往後選，不會重複。`, []);
}));

def("dc", "分治：有序陣列建平衡 BST", () => run((S) => {
  const a = [-10, -3, 0, 5, 9, 12, 15], nodes = [], edges = [];
  const view = (msg, lo, hi, mid) => {
    const cls = {}; a.forEach((_, k) => { if (k < lo || k > hi) cls[k] = "dim"; });
    nodes.forEach((n) => (cls[n.id] = "ok")); // 已經建進樹的數
    if (mid != null) cls[mid] = "cur";
    S(msg, A("nums", a, { cls, ptr: mid != null ? ptr([lo, "lo"], [mid, "mid"], [hi, "hi"]) : {} }), G("建出來的樹", nodes.slice(), edges.slice(), { ncls: mid != null ? { [mid]: "cur" } : {}, w: 400, h: 170 }));
  };
  view("切開：取中間的數當根 → 左半邊遞迴建左子樹、右半邊遞迴建右子樹 → 合併。", 0, a.length - 1);
  (function build(lo, hi, d, par) {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1;
    nodes.push({ id: mid, t: a[mid], x: 30 + mid * 56, y: 26 + d * 55 });
    if (par != null) edges.push({ a: par, b: mid });
    view(`範圍 [${lo}, ${hi}]：中間是 ${a[mid]} → 當${par == null ? "根" : `${a[par]} 的${mid < par ? "左" : "右"}子節點`}`, lo, hi, mid);
    build(lo, mid - 1, d + 1, mid);
    build(mid + 1, hi, d + 1, mid);
  })(0, a.length - 1, 0, null);
  view("完成：每層切一半，樹高 O(log n)，總時間 O(n)。", 0, a.length - 1);
}));

/* ========================= 貪心、數學與位元 ========================= */

def("greedy", "跳躍遊戲：維護最遠能到哪", () => {
  const vs = [[2, 3, 1, 1, 4], [3, 2, 1, 0, 4]];
  return (vi) => run((S) => {
    const nums = vs[vi], n = nums.length; let far = 0;
    const cls = (i, extra) => Object.assign(rg(0, Math.min(far, n - 1), "win"), extra || {});
    S("far = 目前能到達的最遠位置。走到 i 時，用 i + nums[i] 更新 far。", A("nums", nums, { cls: cls() }), V({ far }));
    for (let i = 0; i < n; i++) {
      if (i > far) { S(`i = ${i} > far = ${far} → 走不到 ${i}，回傳 False`, A("nums", nums, { cls: cls(i, { [i]: "bad" }), ptr: ptr([i, "i"], [far, "far"]) }), V({ far })); return; }
      const nf = Math.max(far, i + nums[i]);
      S(`i = ${i}：最遠可以跳到 ${i} + ${nums[i]} = ${i + nums[i]}${nf > far ? ` → far 更新為 ${nf}` : `，沒有比 far = ${far} 遠`}`, A("nums", nums, { cls: cls(i, Object.assign(nf > far ? rg(far + 1, Math.min(nf, n - 1), "mark") : {}, { [i]: "cur" })), ptr: ptr([i, "i"], [Math.min(nf, n - 1), "far"]) }), V({ far: nf }));
      far = nf;
      if (far >= n - 1) { S(`far = ${far} ≥ 最後一格 ${n - 1} → 可以到達，回傳 True`, A("nums", nums, { cls: rg(0, n - 1, "ok") }), V({ far })); return; }
    }
  });
}, { variants: ["可以到達 [2,3,1,1,4]", "到不了 [3,2,1,0,4]"] });

def("math", "埃氏篩：劃掉質數的倍數", () => run((S) => {
  const n = 30, isP = Array(n).fill(true); isP[0] = isP[1] = false;
  const view = (msg, i, newly) => {
    const rows = [], cls = {};
    for (let r = 0; r < 3; r++) { rows.push([]); for (let c = 0; c < 10; c++) { const v = r * 10 + c; rows[r].push(v); cls[`${r},${c}`] = v < 2 ? "dim" : isP[v] ? (v === i ? "cur" : "") : "dim"; } }
    (newly || []).forEach((v) => (cls[`${Math.floor(v / 10)},${v % 10}`] = "bad"));
    S(msg, T(`0 ~ ${n - 1}`, rows, { cls }));
  };
  view("從 2 開始，遇到還沒被劃掉的數就是質數，把它的倍數全部劃掉。");
  for (let i = 2; i * i < n; i++) {
    if (!isP[i]) { view(`${i} 已經被劃掉 → 不是質數，跳過`, i); continue; }
    const m = []; for (let j = i * i; j < n; j += i) { if (isP[j]) m.push(j); isP[j] = false; }
    view(`${i} 是質數 → 從 ${i}×${i} = ${i * i} 開始劃掉它的倍數（更小的倍數已經被更小的質數劃過）`, i, m);
  }
  const ps = []; isP.forEach((v, k) => v && ps.push(k));
  view(`i × i ≥ ${n} 就可以停了。剩下沒被劃掉的都是質數：${ps.join("、")}。時間 O(n log log n)。`, -1);
}));

def("bit", "位元技巧", () => {
  const bits = (x, w) => (x >>> 0).toString(2).padStart(w, "0").slice(-w).split("");
  return (vi) => run((S) => {
    if (vi === 0) {
      let n = 44, cnt = 0;
      S("n & (n − 1) 會把最低位的 1 變成 0。重複做到 n = 0，做了幾次就有幾個 1。", A("n", bits(n, 8), { noidx: true }), V({ n, count: cnt }));
      while (n) {
        const m = n & (n - 1), lowIdx = 7 - Math.log2(n & -n);
        S(`n = ${n}，n − 1 = ${n - 1}：最低位的 1 以下全部翻轉`, A("n", bits(n, 8), { noidx: true, cls: { [lowIdx]: "cur" } }), A("n − 1", bits(n - 1, 8), { noidx: true, cls: rg(lowIdx, 7, "cmp") }), V({ n, count: cnt }));
        cnt++;
        S(`n & (n − 1) = ${m}：最低位的 1 被消掉 → count = ${cnt}`, A("n", bits(n, 8), { noidx: true, cls: { [lowIdx]: "bad" } }), A("n & (n − 1)", bits(m, 8), { noidx: true, cls: { [lowIdx]: "ok" } }), V({ n: m, count: cnt }));
        n = m;
      }
      S(`n = 0 → 結束，44 的二進位有 ${cnt} 個 1。`, A("n", bits(0, 8), { noidx: true }), V({ count: cnt }));
    } else {
      const nums = [4, 1, 2, 1, 2]; let x = 0;
      S("x ^ x = 0、x ^ 0 = x：全部 XOR 起來，出現兩次的會抵銷，剩下的就是只出現一次的數。", A("nums", nums), A("acc", bits(x, 4), { noidx: true }), V({ acc: x }));
      nums.forEach((v, i) => {
        const nx = x ^ v, ch = {}; bits(x, 4).forEach((b, k) => { if (b !== bits(nx, 4)[k]) ch[k] = "mark"; });
        S(`acc ^ ${v}：${x} ^ ${v} = ${nx}`, A("nums", nums, { cls: rg(0, i - 1, "dim", { [i]: "cur" }) }), A(`${v}`, bits(v, 4), { noidx: true }), A("acc", bits(nx, 4), { noidx: true, cls: ch }), V({ acc: nx }));
        x = nx;
      });
      S(`結果 acc = ${x}：1 和 2 各出現兩次被抵銷，${x} 只出現一次。O(n) 時間、O(1) 空間。`, A("nums", nums, { cls: { 0: "ok" } }), A("acc", bits(x, 4), { noidx: true, cls: rg(0, 3, "ok") }), V({ acc: x }));
    }
  });
}, { variants: ["n & (n − 1) 數 1 的個數", "XOR 找只出現一次的數"] });

def("game", "博弈：dp = 先手領先多少", () => run((S) => {
  const nums = [3, 9, 1, 2], n = nums.length, dp = nums.map(() => nums.map(() => ""));
  const view = (msg, cls, ncls) => S(msg, A("nums（只能從兩端拿）", nums, { cls: ncls || {} }), T("dp[i][j]：只剩 nums[i..j] 時，輪到的人最多領先幾分", dp, { ch: nums.map((_, j) => `j=${j}`), rh: nums.map((_, i) => `i=${i}`), cls: cls || {} }));
  view("兩人輪流從頭或尾拿一個數。對手的領先 = 自己的落後，所以 dp[i][j] = max(拿頭 − 對手的 dp, 拿尾 − 對手的 dp)。");
  for (let i = 0; i < n; i++) dp[i][i] = nums[i];
  view("只剩一個數：dp[i][i] = nums[i]", Object.assign({}, ...nums.map((_, i) => ({ [`${i},${i}`]: "mark" }))));
  for (let len = 2; len <= n; len++) for (let i = 0; i + len - 1 < n; i++) {
    const j = i + len - 1, a = nums[i] - dp[i + 1][j], b = nums[j] - dp[i][j - 1];
    dp[i][j] = Math.max(a, b);
    view(`dp[${i}][${j}] = max(拿頭 ${nums[i]} − dp[${i + 1}][${j}], 拿尾 ${nums[j]} − dp[${i}][${j - 1}]) = max(${a}, ${b}) = ${dp[i][j]}`, { [`${i},${j}`]: "cur", [`${i + 1},${j}`]: "cmp", [`${i},${j - 1}`]: "cmp" }, Object.assign(rg(i, j, "win"), { [a >= b ? i : j]: "cur" }));
  }
  view(`dp[0][${n - 1}] = ${dp[0][n - 1]} ≥ 0 → 先手必勝。區間由短到長填，O(n²)。`, { [`0,${n - 1}`]: "ok" });
}));

def("sim", "矩陣模擬：螺旋走訪", () => run((S) => {
  const R = 3, Cn = 4, m = [...Array(R)].map((_, r) => [...Array(Cn)].map((_, c) => r * Cn + c + 1));
  const seen = m.map((r) => r.map(() => false)), out = [];
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]], name = ["右", "下", "左", "上"];
  const view = (msg, cur, d) => {
    const cls = {}; seen.forEach((row, r) => row.forEach((v, c) => { if (v) cls[`${r},${c}`] = "ok"; }));
    if (cur) cls[cur] = "cur";
    S(msg, T("matrix", m, { cls }), A("輸出", out), V({ 方向: name[d] }));
  };
  let r = 0, c = 0, d = 0;
  view("方向陣列：右 → 下 → 左 → 上。下一格出界或已經走過，就換下一個方向。", null, d);
  for (let k = 0; k < R * Cn; k++) {
    seen[r][c] = true; out.push(m[r][c]);
    view(`走到 (${r}, ${c})，輸出 ${m[r][c]}`, `${r},${c}`, d);
    const nr = r + dirs[d][0], nc = c + dirs[d][1];
    if (k < R * Cn - 1 && (nr < 0 || nc < 0 || nr >= R || nc >= Cn || seen[nr][nc])) {
      const nd = (d + 1) % 4;
      view(`往${name[d]}的下一格 (${nr}, ${nc}) ${nr < 0 || nc < 0 || nr >= R || nc >= Cn ? "出界" : "已走過"} → 換方向：往${name[nd]}`, `${r},${c}`, nd);
      d = nd;
    }
    r += dirs[d][0]; c += dirs[d][1];
  }
  view("全部走完。", null, d);
}));

/* ========================= DP ========================= */

def("dpA", "打家劫舍：dp[i] 只看前兩格", () => run((S) => {
  const nums = [2, 7, 9, 3, 1], n = nums.length, dp = Array(n).fill("");
  const view = (msg, cls, dcls) => S(msg, A("nums（每間房子的錢）", nums, { cls: cls || {} }), A("dp[i]：前 i+1 間最多偷多少", dp, { cls: dcls || {} }));
  view("不能偷相鄰的兩間。dp[i] = max(不偷 i：dp[i−1], 偷 i：dp[i−2] + nums[i])。");
  dp[0] = nums[0]; view(`dp[0] = ${nums[0]}（只有一間就偷）`, { 0: "ok" }, { 0: "mark" });
  dp[1] = Math.max(nums[0], nums[1]); view(`dp[1] = max(${nums[0]}, ${nums[1]}) = ${dp[1]}`, { 1: "ok" }, { 1: "mark" });
  for (let i = 2; i < n; i++) {
    const skip = dp[i - 1], take = dp[i - 2] + nums[i];
    dp[i] = Math.max(skip, take);
    view(`dp[${i}] = max(不偷：dp[${i - 1}] = ${skip}, 偷：dp[${i - 2}] + ${nums[i]} = ${take}) = ${dp[i]}`, { [i]: take >= skip ? "ok" : "bad" }, { [i]: "mark", [i - 1]: skip > take ? "ok" : "cmp", [i - 2]: take >= skip ? "ok" : "cmp" });
  }
  view(`答案 dp[${n - 1}] = ${dp[n - 1]}。只用到前兩格，可以壓成兩個變數，空間 O(1)。`, {}, { [n - 1]: "ok" });
}));

def("dpB", "LIS：dp[i] 枚舉前面所有 j", () => run((S) => {
  const nums = [10, 9, 2, 5, 3, 7, 101, 18], n = nums.length, dp = Array(n).fill(1);
  const view = (msg, i, j, ok) => S(msg, A("nums", nums, { cls: j != null ? { [i]: "cur", [j]: ok ? "ok" : "bad" } : { [i]: "cur" }, ptr: ptr([j, "j"], [i, "i"]) }), A("dp[i]：以 nums[i] 結尾的 LIS 長度", dp, { cls: j != null ? { [i]: "mark", [j]: ok ? "ok" : "" } : { [i]: "mark" } }));
  S("dp[i] 初始都是 1（只有自己）。對每個 i，看前面每個 j：nums[j] < nums[i] 就可以把 i 接在 j 後面。", A("nums", nums), A("dp", dp));
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const ok = nums[j] < nums[i];
      if (ok && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; view(`${nums[j]} < ${nums[i]} → 接在後面：dp[${i}] = dp[${j}] + 1 = ${dp[i]}`, i, j, true); }
      else view(ok ? `${nums[j]} < ${nums[i]}，但 dp[${j}] + 1 = ${dp[j] + 1} 沒有更長` : `${nums[j]} ≥ ${nums[i]} → 不能接`, i, j, false);
    }
  }
  const best = Math.max(...dp);
  S(`答案 = max(dp) = ${best}。兩層迴圈 O(n²)；用 tails + 二分可以做到 O(n log n)。`, A("nums", nums), A("dp", dp, { cls: Object.assign({}, ...dp.map((v, k) => (v === best ? { [k]: "ok" } : {}))) }));
}));

def("dpC", "最大子陣列乘積：同時記最大與最小", () => run((S) => {
  const nums = [2, 3, -2, 4, -1], n = nums.length, MX = Array(n).fill(""), MN = Array(n).fill("");
  let best = nums[0]; MX[0] = MN[0] = nums[0];
  const view = (msg, i, extra) => S(msg, A("nums", nums, { cls: Object.assign(i != null ? { [i]: "cur" } : {}, extra || {}) }), A("mx：以 i 結尾的最大乘積", MX, { cls: i != null ? { [i]: "mark" } : {} }), A("mn：以 i 結尾的最小乘積", MN, { cls: i != null ? { [i]: "mark" } : {} }), V({ best }));
  view("「連續」→ 定義成「以 i 結尾」。負數會讓最大變最小、最小變最大，所以兩個都要記。", 0);
  for (let i = 1; i < n; i++) {
    const x = nums[i], a = MX[i - 1] * x, b = MN[i - 1] * x;
    MX[i] = Math.max(x, a, b); MN[i] = Math.min(x, a, b);
    const up = MX[i] > best; best = Math.max(best, MX[i]);
    view(`x = ${x}：候選 = 自己 ${x}、mx×x = ${a}、mn×x = ${b} → mx = ${MX[i]}、mn = ${MN[i]}${x < 0 ? "（負數讓大小對調）" : ""}${up ? `，best = ${best}` : ""}`, i);
  }
  view(`答案 best = ${best}（整段 2×3×(−2)×4×(−1)）。只用前一格，空間 O(1)。`, null, rg(0, n - 1, "ok"));
}));

def("dpGrid", "網格 DP：最小路徑和", () => run((S) => {
  const g = [[1, 3, 1], [1, 5, 1], [4, 2, 1]], R = 3, Cn = 3, dp = g.map((r) => r.map(() => ""));
  const view = (msg, cls) => S(msg, T("grid", g, {}), T("dp[i][j]：走到 (i, j) 的最小路徑和", dp, { cls: cls || {} }));
  view("只能往右或往下 → (i, j) 只能從上面或左邊來：dp[i][j] = min(上, 左) + grid[i][j]。");
  for (let i = 0; i < R; i++) for (let j = 0; j < Cn; j++) {
    let msg, cls = { [`${i},${j}`]: "cur" };
    if (!i && !j) { dp[0][0] = g[0][0]; msg = `起點 dp[0][0] = ${g[0][0]}`; }
    else if (!i) { dp[i][j] = dp[i][j - 1] + g[i][j]; cls[`${i},${j - 1}`] = "cmp"; msg = `第一列只能從左邊來：${dp[i][j - 1]} + ${g[i][j]} = ${dp[i][j]}`; }
    else if (!j) { dp[i][j] = dp[i - 1][j] + g[i][j]; cls[`${i - 1},${j}`] = "cmp"; msg = `第一行只能從上面來：${dp[i - 1][j]} + ${g[i][j]} = ${dp[i][j]}`; }
    else { const u = dp[i - 1][j], l = dp[i][j - 1]; dp[i][j] = Math.min(u, l) + g[i][j]; cls[`${i - 1},${j}`] = u <= l ? "ok" : "cmp"; cls[`${i},${j - 1}`] = l < u ? "ok" : "cmp"; msg = `min(上 ${u}, 左 ${l}) + ${g[i][j]} = ${dp[i][j]}`; }
    view(msg, cls);
  }
  const path = {}; let i = R - 1, j = Cn - 1; path[`${i},${j}`] = "ok";
  while (i || j) { if (!i) j--; else if (!j) i--; else if (dp[i - 1][j] <= dp[i][j - 1]) i--; else j--; path[`${i},${j}`] = "ok"; }
  view(`答案 dp[2][2] = ${dp[2][2]}。綠色是倒推回去的最佳路徑。O(mn)。`, path);
}));

def("dp2", "雙序列 DP：LCS 最長公共子序列", () => run((S) => {
  const s = "abcde", t = "ace", m = s.length, n = t.length;
  const dp = [...Array(m + 1)].map(() => Array(n + 1).fill(0));
  const view = (msg, cls) => S(msg, T("dp[i][j]：s 前 i 個、t 前 j 個的 LCS", dp, { ch: ["∅", ...t], rh: ["∅", ...s], corner: "s \\ t", cls: cls || {} }));
  view("多一行一列代表空字串（全 0）。比較兩邊的最後一個字元 s[i−1]、t[j−1]。");
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    if (s[i - 1] === t[j - 1]) {
      dp[i][j] = dp[i - 1][j - 1] + 1;
      view(`'${s[i - 1]}' = '${t[j - 1]}' → 配對成功：左上 + 1 = ${dp[i][j]}`, { [`${i},${j}`]: "cur", [`${i - 1},${j - 1}`]: "ok" });
    } else {
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      view(`'${s[i - 1]}' ≠ '${t[j - 1]}' → 丟掉其中一邊：max(上 ${dp[i - 1][j]}, 左 ${dp[i][j - 1]}) = ${dp[i][j]}`, { [`${i},${j}`]: "cur", [`${i - 1},${j}`]: "cmp", [`${i},${j - 1}`]: "cmp" });
    }
  }
  view(`答案 dp[${m}][${n}] = ${dp[m][n]}（"ace"）。O(mn)。`, { [`${m},${n}`]: "ok" });
}));

const knap2D = (S, zero) => {
  const items = [1, 2, 3], target = 4, n = items.length;
  const dp = Array.from({ length: n + 1 }, () => Array(target + 1).fill(0)); dp[0][0] = 1;
  const rh = ["i=0：不用物品", ...items.map((w, k) => `i=${k + 1}：多了 ${w}`)];
  const ch = Array.from({ length: target + 1 }, (_, c) => `c=${c}`);
  const view = (msg, cls, vars) => S(msg, T("dp[i][c]：只用前 i 個物品，湊出 c 的方法數（藍 = 不選來源、淺色 = 選的來源）", dp.map((r) => r.slice()), { ch, rh, cls: cls || {} }), V(vars || {}));
  view(zero
    ? "0/1 背包（二維）：dp[i][c] = dp[i−1][c]（不選第 i 個）+ dp[i−1][c−w]（選它，從「上一列」來）。物品 [1, 2, 3]，湊出 4 有幾種？"
    : "完全背包（二維）：dp[i][c] = dp[i−1][c]（不選）+ dp[i][c−w]（再選一個，從「同一列」來）。物品 [1, 2, 3]，湊出 4 有幾種（不計順序）？", { "0,0": "ok" });
  for (let i = 1; i <= n; i++) {
    const w = items[i - 1];
    for (let c = 0; c <= target; c++) {
      const skip = dp[i - 1][c];
      if (c < w) {
        dp[i][c] = skip;
        view(`i = ${i}（w = ${w}），c = ${c} < ${w} 放不下 → 只能不選：dp[${i}][${c}] = dp[${i - 1}][${c}] = ${skip}`, { [`${i},${c}`]: "cur", [`${i - 1},${c}`]: "cmp" }, { 物品: w, c });
        continue;
      }
      const ti = zero ? i - 1 : i, take = dp[ti][c - w];
      dp[i][c] = skip + take;
      const why = zero ? `選的來源在上一列 → ${w} 只用一次` : `選的來源在同一列，它可能已經用過 ${w} → ${w} 可以重複用`;
      view(`dp[${i}][${c}] = dp[${i - 1}][${c}] + dp[${ti}][${c - w}] = ${skip} + ${take} = ${dp[i][c]}（${why}）`, { [`${i},${c}`]: "cur", [`${i - 1},${c}`]: "cmp", [`${ti},${c - w}`]: "win" }, { 物品: w, c });
    }
  }
  view(zero
    ? `答案 dp[${n}][${target}] = ${dp[n][target]}（只有 1+3）。每一列只看上一列 → 可以壓成一維；但「選」要讀的 dp[c−w] 必須還是上一列的舊值，所以容量要倒序。`
    : `答案 dp[${n}][${target}] = ${dp[n][target]}（1111、112、22、13）。「選」要讀的是同一列的新值 dp[i][c−w] → 壓成一維時容量正序，左邊會先被更新好。`, { [`${n},${target}`]: "ok" });
};

def("knap", "背包 DP：迴圈方向決定能不能重複用", () => {
  return (v) => run((S) => {
    if (v === 0 || v === 2) return knap2D(S, v === 0);
    const vi = [, 0, , 1, 2][v];
    const items = [1, 2, 3], target = 4, dp = Array(target + 1).fill(0); dp[0] = 1;
    const view = (msg, cls, vars) => S(msg, A("dp[c]：湊出 c 的方法數", dp, { cls: cls || {} }), V(vars || {}));
    if (vi === 2) {
      view("求排列數（1+3 和 3+1 算不同種）：外圈容量、內圈物品。dp[0] = 1。", { 0: "ok" });
      for (let c = 1; c <= target; c++) for (const w of items) {
        if (c < w) continue;
        dp[c] += dp[c - w];
        view(`c = ${c}，最後一個放 ${w}：dp[${c}] += dp[${c - w}] = ${dp[c - w]} → ${dp[c]}`, { [c]: "cur", [c - w]: "cmp" }, { c, "最後放": w });
      }
      view(`答案 dp[${target}] = ${dp[target]}（1111、112、121、211、22、13、31）。`, { [target]: "ok" });
      return;
    }
    const zero = vi === 0;
    view(zero ? "0/1 背包：每個數最多用一次 → 容量倒序。物品 [1, 2, 3]，湊出 4 有幾種？" : "完全背包：每個數可以無限次 → 容量正序。物品 [1, 2, 3]，湊出 4 有幾種（不計順序）？", { 0: "ok" });
    for (const w of items) {
      const cs = []; if (zero) for (let c = target; c >= w; c--) cs.push(c); else for (let c = w; c <= target; c++) cs.push(c);
      view(`放入物品 ${w}：c 從 ${cs[0]} ${zero ? "往下" : "往上"}到 ${cs[cs.length - 1]}`, {}, { 物品: w, 方向: zero ? "倒序 ←" : "正序 →" });
      for (const c of cs) {
        const before = dp[c - w];
        dp[c] += dp[c - w];
        const note = zero ? `（dp[${c - w}] 還沒被這個物品更新過 → ${w} 只會用一次）` : c - w >= w ? `（dp[${c - w}] 已經用過 ${w} → ${w} 可以重複用）` : "";
        view(`dp[${c}] += dp[${c - w}] = ${before} → ${dp[c]} ${note}`, { [c]: "cur", [c - w]: "cmp" }, { 物品: w, 方向: zero ? "倒序 ←" : "正序 →" });
      }
    }
    view(zero ? `答案 dp[4] = ${dp[4]}（只有 1+3）。` : `答案 dp[4] = ${dp[4]}（1111、112、22、13）。`, { [target]: "ok" });
  });
}, { variants: ["0/1 背包：二維 dp[i][c]", "0/1 背包：壓成一維（容量倒序）", "完全背包：二維 dp[i][c]", "完全背包：壓成一維（容量正序）", "排列數（外圈容量）"] });

def("state", "狀態機 DP：買賣股票含冷凍期", () => run((S) => {
  const prices = [1, 2, 3, 0, 2], n = prices.length;
  const rows = [["", ...prices.map(() => "")], ["", ...prices.map(() => "")], ["", ...prices.map(() => "")]];
  let hold = -Infinity, sold = -Infinity, rest = 0;
  const put = (d) => { rows[0][d] = show(hold); rows[1][d] = show(sold); rows[2][d] = show(rest); };
  put(0);
  const view = (msg, cls) => S(msg, T("每天結束時，三種狀態的最大利潤", rows, { ch: ["開始", ...prices.map((p, d) => `第${d}天 $${p}`)], rh: ["hold 持有", "sold 剛賣", "rest 空手"], cls: cls || {} }));
  view("hold → 賣出 → sold → 隔天冷凍 → rest → 買入 → hold。每個狀態只能從規則允許的狀態轉來。");
  prices.forEach((p, d) => {
    const nh = Math.max(hold, rest - p), ns = hold + p, nr = Math.max(rest, sold);
    const c = d + 1, pc = d;
    view(`第 ${d} 天（$${p}）：hold = max(繼續持有 ${show(hold)}, 空手買入 ${show(rest)} − ${p}) = ${show(nh)}`, { [`0,${c}`]: "cur", [`0,${pc}`]: "cmp", [`2,${pc}`]: "cmp" });
    view(`sold = 昨天持有今天賣 = ${show(hold)} + ${p} = ${show(ns)}；rest = max(繼續空手 ${show(rest)}, 冷凍期結束 ${show(sold)}) = ${show(nr)}`, { [`1,${c}`]: "cur", [`2,${c}`]: "cur", [`0,${pc}`]: "cmp", [`1,${pc}`]: "cmp", [`2,${pc}`]: "cmp" });
    hold = nh; sold = ns; rest = nr; put(c);
    view(`第 ${d} 天結束`, { [`0,${c}`]: "mark", [`1,${c}`]: "mark", [`2,${c}`]: "mark" });
  });
  view(`答案 = max(sold, rest) = ${Math.max(sold, rest)}。三個變數就夠，O(n) 時間、O(1) 空間。`, { [`${sold >= rest ? 1 : 2},${n}`]: "ok" });
}));

def("interval", "區間 DP：最長回文子序列", () => run((S) => {
  const s = "bbbab", n = s.length, dp = [...Array(n)].map(() => Array(n).fill(""));
  const view = (msg, cls, scls) => S(msg, A("s", [...s], { cls: scls || {} }), T("dp[i][j]：s[i..j] 的最長回文子序列", dp, { ch: [...s].map((c, j) => `${j}:${c}`), rh: [...s].map((c, i) => `${i}:${c}`), cls: cls || {} }));
  view("大區間依賴小區間 dp[i+1][j−1]、dp[i+1][j]、dp[i][j−1]，所以 i 從大到小、j 從小到大。");
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    view(`dp[${i}][${i}] = 1（單一字元）`, { [`${i},${i}`]: "mark" }, { [i]: "cur" });
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) {
        const inner = j - i > 1 ? dp[i + 1][j - 1] : 0;
        dp[i][j] = inner + 2;
        view(`s[${i}] = s[${j}] = '${s[i]}' → 兩端都要：dp[${i + 1}][${j - 1}] + 2 = ${dp[i][j]}`, Object.assign({ [`${i},${j}`]: "cur" }, j - i > 1 ? { [`${i + 1},${j - 1}`]: "ok" } : {}), Object.assign(rg(i, j, "win"), { [i]: "ok", [j]: "ok" }));
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
        view(`s[${i}] ≠ s[${j}] → 丟掉一端：max(dp[${i + 1}][${j}], dp[${i}][${j - 1}]) = ${dp[i][j]}`, { [`${i},${j}`]: "cur", [`${i + 1},${j}`]: "cmp", [`${i},${j - 1}`]: "cmp" }, Object.assign(rg(i, j, "win"), { [i]: "bad", [j]: "bad" }));
      }
    }
  }
  view(`答案 dp[0][${n - 1}] = ${dp[0][n - 1]}（"bbbb"）。O(n²)。`, { [`0,${n - 1}`]: "ok" });
}));

def("treedp2", "樹形 DP：打家劫舍 III", () => run((S) => {
  const arr = [3, 2, 3, null, 3, null, 1], t = heapTree(arr, 320, 170), ncls = {}, nsub = {};
  const view = (msg) => S(msg, G("二元樹（不能同時偷父子）", t.nodes, t.edges, { ncls, nsub, w: 320, h: 170 }));
  view("每個節點回傳 (偷它, 不偷它) 兩個值，父節點用子節點的兩個值算自己的。");
  const res = (function dfs(i) {
    if (i >= arr.length || arr[i] == null) return [0, 0];
    ncls[i] = "mark";
    const L = dfs(2 * i + 1), R = dfs(2 * i + 2);
    const rob = arr[i] + L[1] + R[1], not = Math.max(...L) + Math.max(...R);
    ncls[i] = "cur"; nsub[i] = `(${rob}, ${not})`;
    view(`${arr[i]}：偷 = ${arr[i]} + 左不偷 ${L[1]} + 右不偷 ${R[1]} = ${rob}；不偷 = max(左) ${Math.max(...L)} + max(右) ${Math.max(...R)} = ${not}`);
    ncls[i] = "ok";
    return [rob, not];
  })(0);
  view(`答案 = max(${res[0]}, ${res[1]}) = ${Math.max(...res)}。後序 DFS，O(n)。`);
}));

def("bitmask", "狀態壓縮 DP：走過所有點的最短路", () => run((S) => {
  const n = 4, P = [[60, 50], [230, 50], [230, 170], [60, 170]];
  const w = [[0, 1, 4, 3], [1, 0, 2, 5], [4, 2, 0, 1], [3, 5, 1, 0]];
  const nodes = P.map(([x, y], i) => ({ id: i, x, y }));
  const edges = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) edges.push({ a: i, b: j, w: w[i][j] });
  const masks = []; for (let m = 1; m < 1 << n; m++) if (m & 1) masks.push(m);
  const dp = {}; masks.forEach((m) => (dp[m] = Array(n).fill(Infinity))); dp[1][0] = 0;
  const bin = (m) => m.toString(2).padStart(n, "0");
  const view = (msg, row, cells, ncls) => {
    const rows = masks.map((m) => dp[m].map((v, i) => ((m >> i) & 1 ? show(v) : "—")));
    const cls = {}; (cells || []).forEach(([r, c, k]) => (cls[`${r},${c}`] = k));
    if (row != null) for (let c = 0; c < n; c++) if (!cls[`${row},${c}`]) cls[`${row},${c}`] = "win";
    S(msg, G("完全圖（邊上是距離）", nodes, edges, { ncls: ncls || {}, w: 290, h: 220 }), T("dp[mask][i]：走過 mask 裡的點、停在 i 的最短距離", rows, { ch: [0, 1, 2, 3].map((i) => `停在 ${i}`), rh: masks.map(bin), corner: "mask", cls }));
  };
  view("從 0 出發。mask 的第 i 位（從右數）= 1 表示點 i 走過了。dp[0001][0] = 0。", 0, [[0, 0, "ok"]], { 0: "cur" });
  masks.forEach((m, r) => {
    const upd = [], vis = {};
    for (let i = 0; i < n; i++) {
      if (!((m >> i) & 1) || dp[m][i] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        if ((m >> j) & 1) continue;
        const nm = m | (1 << j), nd = dp[m][i] + w[i][j];
        if (nd < dp[nm][j]) { dp[nm][j] = nd; upd.push([masks.indexOf(nm), j, "mark"]); }
      }
      vis[i] = "cur";
    }
    if (upd.length) view(`從 mask = ${bin(m)} 出發，各自加入一個還沒走過的點，更新 ${upd.length} 格`, r, upd, vis);
  });
  const full = (1 << n) - 1, best = Math.min(...dp[full]);
  view(`答案 = min(dp[1111]) = ${best}（0 → 1 → 2 → 3）。狀態數 2ⁿ × n，每個狀態試 n 個轉移：O(2ⁿ · n²)。`, masks.length - 1, dp[full].map((v, c) => [masks.length - 1, c, v === best ? "ok" : "win"]));
}));

/* ========================= 資料範圍 ========================= */

def("range", "拖動 n，看哪些複雜度跑得完", null, {
  custom(el) {
    el.innerHTML = `<div class="vz-range"><div class="vz-rtop">n ≈ <b class="vz-nv"></b><input type="range" min="1" max="9" step="0.5" value="5"></div><div class="vz-rows"></div><div class="vz-note">以每秒約 10⁸ 次運算估算，運算量超過 10⁸ 就很可能 TLE。長條的虛線是 10⁸。</div></div>`;
    const inp = el.querySelector("input"), out = el.querySelector(".vz-rows"), nb = el.querySelector(".vz-nv");
    const fact = (n) => { let r = 1; for (let i = 2; i <= n && r < 1e300; i++) r *= i; return r; };
    const fs = [["O(log n)", (n) => Math.log2(n)], ["O(n)", (n) => n], ["O(n log n)", (n) => n * Math.log2(n)], ["O(n²)", (n) => n * n], ["O(n³)", (n) => n ** 3], ["O(2ⁿ)", (n) => 2 ** n], ["O(n!)", fact]];
    const fmt = (x) => (!isFinite(x) || x > 1e30 ? "> 10³⁰" : x < 1e4 ? Math.round(x).toLocaleString() : "≈ 10^" + Math.log10(x).toFixed(1));
    const upd = () => {
      const n = Math.round(10 ** +inp.value);
      nb.textContent = n.toLocaleString();
      out.innerHTML = fs.map(([name, f]) => {
        const ops = f(n), ok = ops <= 1e8, wd = Math.min(100, Math.max(1.5, (Math.log10(Math.max(ops, 1)) / 16) * 100));
        return `<div class="vz-rrow ${ok ? "ok" : "bad"}"><span class="vz-rname">${name}</span><span class="vz-rbar"><i style="width:${wd}%"></i><em></em></span><span class="vz-rops">${fmt(ops)}</span><span class="vz-rres">${ok ? "✓ 可以" : "✗ 太慢"}</span></div>`;
      }).join("");
    };
    inp.addEventListener("input", upd); upd();
  },
});

/* ========================= 繪製 ========================= */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function rArr(p) {
  const cls = p.cls || {}, pt = p.ptr || {}, base = p.base || 0;
  let h = '<div class="vz-arr">';
  for (let k = 0; k < (p.off || 0); k++) h += '<div class="vz-c vz-blank"><div class="vz-ptr"></div><div class="vz-box"></div><div class="vz-idx"></div></div>';
  p.vals.forEach((v, i) => {
    h += `<div class="vz-c ${cls[i] || ""}"><div class="vz-ptr">${esc(pt[i] || "")}</div><div class="vz-box">${esc(v)}</div><div class="vz-idx">${p.noidx ? "" : i + base}</div></div>`;
  });
  if (!p.vals.length) h += '<div class="vz-empty">（空）</div>';
  return h + "</div>";
}

function rTbl(p) {
  const cls = p.cls || {};
  let h = '<table class="vz-tbl">';
  if (p.ch) h += "<tr>" + (p.rh ? `<th>${esc(p.corner || "")}</th>` : "") + p.ch.map((c) => `<th>${esc(c)}</th>`).join("") + "</tr>";
  p.rows.forEach((row, r) => {
    h += "<tr>" + (p.rh ? `<th>${esc(p.rh[r])}</th>` : "") + row.map((v, c) => `<td class="${cls[r + "," + c] || ""}">${esc(v == null ? "" : v)}</td>`).join("") + "</tr>";
  });
  return h + "</table>";
}

function rGraph(p) {
  const W = p.w || 420, H = p.h || 220, R = p.r || 16, N = {}, ncls = p.ncls || {}, nsub = p.nsub || {};
  p.nodes.forEach((n) => (N[n.id] = n));
  let s = `<svg class="vz-svg" viewBox="0 0 ${W} ${H}" style="max-width:${W}px"><defs><marker id="vz-ar" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="vz-arhead"/></marker></defs>`;
  for (const e of p.edges) {
    const a = N[e.a], b = N[e.b];
    if (!a || !b) continue;
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const gap = R + (e.d ? 3 : 0);
    let path, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    if (e.bend) {
      const cx = mx - uy * e.bend * 2, cy = my + ux * e.bend * 2;
      const v1x = cx - a.x, v1y = cy - a.y, l1 = Math.hypot(v1x, v1y), v2x = b.x - cx, v2y = b.y - cy, l2 = Math.hypot(v2x, v2y);
      const sx = a.x + (v1x / l1) * R, sy = a.y + (v1y / l1) * R, ex = b.x - (v2x / l2) * gap, ey = b.y - (v2y / l2) * gap;
      path = `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`;
      mx = (sx + 2 * cx + ex) / 4; my = (sy + 2 * cy + ey) / 4;
    } else {
      path = `M${a.x + ux * R},${a.y + uy * R} L${b.x - ux * gap},${b.y - uy * gap}`;
    }
    s += `<path class="vz-e ${e.c || ""}" d="${path}"${e.d ? ' marker-end="url(#vz-ar)"' : ""}/>`;
    if (e.w != null) s += `<g class="vz-ew ${e.c || ""}"><rect x="${mx - 10}" y="${my - 9}" width="20" height="18" rx="5"/><text x="${mx}" y="${my + 4}">${esc(e.w)}</text></g>`;
  }
  for (const n of p.nodes) {
    const c = n.c || ncls[n.id] || "";
    s += `<g class="vz-n ${c}"><circle cx="${n.x}" cy="${n.y}" r="${R}"/>`;
    if (c.split(" ").includes("end")) s += `<circle class="vz-ring" cx="${n.x}" cy="${n.y}" r="${R - 4}"/>`;
    s += `<text x="${n.x}" y="${n.y + 4.5}">${esc(n.t == null ? n.id : n.t)}</text>`;
    const sub = n.s != null ? n.s : nsub[n.id];
    if (sub != null && sub !== "") s += `<text class="vz-sub" x="${n.x}" y="${n.y + R + 14}">${esc(sub)}</text>`;
    s += "</g>";
  }
  return s + "</svg>";
}

function rIV(p) {
  const mn = p.min, mx = p.max, pct = (v) => ((v - mn) / (mx - mn)) * 100;
  let h = '<div class="vz-iv">';
  p.items.forEach((it) => {
    h += `<div class="vz-ivrow"><div class="vz-ivbar ${it.c || ""}" style="left:${pct(it.s)}%;width:${pct(it.e) - pct(it.s)}%">${esc(it.label || `[${it.s},${it.e}]`)}</div></div>`;
  });
  if (!p.items.length) h += '<div class="vz-empty">（空）</div>';
  h += '<div class="vz-ivaxis">';
  for (let v = mn; v <= mx; v++) h += `<span style="left:${pct(v)}%">${v}</span>`;
  h += "</div>";
  if (p.line != null) h += `<div class="vz-ivline" style="left:${pct(p.line)}%"></div>`;
  return h + "</div>";
}

function rPanel(p) {
  let body;
  if (p.t === "arr") body = rArr(p);
  else if (p.t === "tbl") body = rTbl(p);
  else if (p.t === "graph") body = rGraph(p);
  else if (p.t === "iv") body = rIV(p);
  else if (p.t === "vars") body = '<div class="vz-vars">' + Object.entries(p.vars).map(([k, v]) => `<span><b>${esc(k)}</b> = ${esc(v)}</span>`).join("") + "</div>";
  else if (p.t === "chips") body = '<div class="vz-chips">' + (p.items.length ? p.items.map((x, i) => `<span class="vz-chip ${(p.cls || {})[i] || ""}">${esc(x)}</span>`).join("") : '<span class="vz-empty">（空）</span>') + "</div>";
  const wide = p.t === "iv" || p.wide ? " wide" : "";
  return `<div class="vz-panel vz-${p.t}${wide}">${p.label ? `<div class="vz-label">${esc(p.label)}</div>` : ""}${body}</div>`;
}

/* ========================= 播放器 ========================= */

function mount(el) {
  const v = VIZ[el.dataset.viz];
  if (!v) { el.remove(); return; }
  if (v.opts.custom) {
    el.innerHTML = `<div class="vz-head"><span class="vz-badge">互動</span><span class="vz-title">${esc(v.title)}</span></div><div class="vz-body"></div>`;
    v.opts.custom(el.querySelector(".vz-body"));
    return;
  }
  const variants = v.opts.variants;
  const build = variants ? v.build() : () => v.build();
  el.tabIndex = 0;
  el.innerHTML = `<div class="vz-head"><span class="vz-badge">動畫</span><span class="vz-title">${esc(v.title)}</span>${variants ? `<select class="vz-var">${variants.map((x, i) => `<option value="${i}">${esc(x)}</option>`).join("")}</select>` : ""}</div>
<div class="vz-stage"></div><div class="vz-msg"></div>
<div class="vz-ctrl"><button data-a="reset" title="回到開頭">⏮</button><button data-a="prev" title="上一步（←）">◀</button><button data-a="play" class="vz-play" title="播放 / 暫停（空白鍵）">▶ 播放</button><button data-a="next" title="下一步（→）">▶</button><input type="range" class="vz-seek" min="0" value="0" aria-label="進度"><span class="vz-count"></span><select class="vz-speed" aria-label="速度"><option value="1700">慢</option><option value="1000" selected>中</option><option value="450">快</option></select></div>`;
  const $ = (s) => el.querySelector(s);
  const stage = $(".vz-stage"), msg = $(".vz-msg"), seek = $(".vz-seek"), count = $(".vz-count"), playBtn = $(".vz-play"), speed = $(".vz-speed");
  let frames = [], i = 0, timer = null;
  const showF = () => {
    const f = frames[i];
    stage.innerHTML = f.panels.map(rPanel).join("");
    msg.innerHTML = `<b>步驟 ${i + 1}</b>　${esc(f.msg)}`;
    seek.value = i; count.textContent = `${i + 1} / ${frames.length}`;
  };
  const stop = () => { clearInterval(timer); timer = null; playBtn.textContent = "▶ 播放"; };
  const play = () => {
    if (i >= frames.length - 1) i = 0;
    showF(); playBtn.textContent = "⏸ 暫停";
    timer = setInterval(() => { if (i >= frames.length - 1) return stop(); i++; showF(); }, +speed.value);
  };
  const load = (vi) => { stop(); frames = build(vi); i = 0; seek.max = frames.length - 1; showF(); };
  const act = (a) => {
    if (a === "play") return timer ? stop() : play();
    stop();
    if (a === "reset") i = 0;
    if (a === "prev") i = Math.max(0, i - 1);
    if (a === "next") i = Math.min(frames.length - 1, i + 1);
    showF();
  };
  el.querySelectorAll("button[data-a]").forEach((b) => (b.onclick = () => act(b.dataset.a)));
  seek.oninput = () => { stop(); i = +seek.value; showF(); };
  speed.onchange = () => { if (timer) { stop(); play(); } };
  if (variants) $(".vz-var").onchange = (e) => load(+e.target.value);
  el.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") { act("next"); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { act("prev"); e.preventDefault(); }
    else if (e.key === " ") { act("play"); e.preventDefault(); }
  });
  load(0);
}

function mountAll() {
  document.querySelectorAll(".viz[data-viz]").forEach((el) => {
    try { mount(el); } catch (err) { el.innerHTML = `<div class="vz-msg">動畫載入失敗：${esc(err.message)}</div>`; }
  });
}

global.NotesViz = { VIZ, mount, mountAll };
if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
}
})(typeof window !== "undefined" ? window : globalThis);
