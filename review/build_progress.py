#!/usr/bin/env python3
"""
產生 review/Progress-by-Topic.md（題型分佈與刷題進度總覽）。

用法：
  python3 review/build_progress.py           重新產生 Progress-by-Topic.md
  python3 review/build_progress.py --check   只檢查有沒有尚未分類的題目（給 SessionStart hook 用）

資料來源：
  - 題目檔案：repo 根目錄下的 <題號>.*.cpp / .py
  - 分類資料：review/classification.json（題號 -> 題型 key 清單），由 Claude 讀程式碼後判斷並維護
  - 題型定義：本檔的 GROUPS（判斷方法另外手動維護在 review/Study-Notes.md）
"""
import json, os, re, sys
from urllib.parse import quote
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
OUT = os.path.join(HERE, "Progress-by-Topic.md")
DATA = os.path.join(HERE, "classification.json")

# (key, 中文名稱)；各題型的判斷方法寫在 review/Study-Notes.md
GROUPS = [
 ("陣列、字串與雜湊", [
  ("hash", "陣列與雜湊表 (Array & Hashing)"),
  ("string", "字串處理 (String)"),
  ("inplace", "原地雜湊 / Cyclic Sort"),
  ("matching", "字串匹配 (KMP / Rabin-Karp)"),
 ]),
 ("指標與區間", [
  ("two", "雙指標 (Two Pointers)"),
  ("fastslow", "快慢指標 (Fast & Slow Pointers)"),
  ("window", "滑動視窗 (Sliding Window)"),
  ("prefix", "前綴和 (Prefix Sum)"),
  ("intervals", "區間問題 (Intervals)"),
  ("sweep", "掃描線 / 差分陣列 (Sweep Line)"),
 ]),
 ("堆疊、佇列與堆積", [
  ("stack", "堆疊 (Stack)"),
  ("mono", "單調堆疊 / 單調佇列 (Monotonic Stack / Queue)"),
  ("heap", "堆積 / 優先佇列 (Heap / Priority Queue)"),
 ]),
 ("二分搜尋與排序", [
  ("bs", "二分搜尋 (Binary Search)"),
  ("sort", "排序 / Quick Select / Bucket Sort"),
  ("ordered", "有序集合 (Ordered Set / TreeMap)"),
 ]),
 ("鏈結串列與設計", [
  ("ll", "鏈結串列 (Linked List)"),
  ("design", "資料結構設計 (Design)"),
 ]),
 ("樹", [
  ("tree", "二元樹遍歷 (Tree DFS / BFS)"),
  ("bst", "二元搜尋樹 (BST)"),
  ("treedp", "樹形 DP (Tree DP)"),
  ("trie", "前綴樹 (Trie)"),
  ("seg", "線段樹 / 樹狀陣列 (Segment Tree / BIT)"),
 ]),
 ("圖", [
  ("graph", "圖的遍歷 (Graph / Grid DFS & BFS)"),
  ("bfs", "BFS 最短路徑 (無權重)"),
  ("topo", "拓撲排序 (Topological Sort)"),
  ("uf", "並查集 (Union Find)"),
  ("sp", "加權最短路徑 (Dijkstra / Bellman-Ford)"),
  ("mst", "最小生成樹 (MST: Prim / Kruskal)"),
  ("advgraph", "進階圖論 (Euler Path / Tarjan)"),
 ]),
 ("搜尋與分治", [
  ("bt", "回溯 (Backtracking)"),
  ("dc", "分治 (Divide and Conquer)"),
 ]),
 ("動態規劃", [
  ("dp1", "一維 DP (1D DP)"),
  ("dp2", "二維 DP (Grid / 雙字串 DP)"),
  ("knap", "背包 DP (Knapsack)"),
  ("state", "狀態機 DP (State Machine)"),
  ("interval", "區間 DP (Interval DP)"),
  ("bitmask", "狀態壓縮 (Bitmask DP / BFS)"),
 ]),
 ("貪心、數學與位元", [
  ("greedy", "貪心 (Greedy)"),
  ("math", "數學 (Math & Number Theory)"),
  ("bit", "位元運算 (Bit Manipulation)"),
  ("game", "博弈 (Game Theory)"),
  ("sim", "矩陣與模擬 (Matrix & Simulation)"),
 ]),
]

VALID = {k for _, cats in GROUPS for k, _ in cats}


def load():
    files = defaultdict(list)
    for f in sorted(os.listdir(REPO)):
        m = re.match(r"^(\d+)\.", f)
        if m and f.endswith((".cpp", ".py")):
            files[int(m.group(1))].append(f)
    with open(DATA, encoding="utf-8") as fp:
        cls = {int(k): v for k, v in json.load(fp).items()}
    bad = {n: [c for c in v if c not in VALID] for n, v in cls.items()}
    bad = {n: v for n, v in bad.items() if v}
    if bad:
        sys.exit(f"classification.json 有未定義的題型 key：{bad}")
    return files, cls


def check(files, cls):
    missing = sorted(n for n in files if n not in cls)
    stale = sorted(n for n in cls if n not in files)
    if not missing and not stale:
        return 0
    lines = ["[LeetCode 題型進度] review/Progress-by-Topic.md 需要更新："]
    if missing:
        lines.append("尚未分類的題目：")
        lines += [f"  - {', '.join(files[n])}" for n in missing]
    if stale:
        lines.append(f"classification.json 中有但檔案已不存在的題號：{stale}")
    lines.append("請依 CLAUDE.md「題型進度檔維護」的流程處理。")
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "SessionStart",
                                             "additionalContext": "\n".join(lines)}},
                     ensure_ascii=False))
    return 0


def link(files, n):
    fs = sorted(files[n], key=lambda f: ("ver2" in f, f))
    return " ".join(f"[{n if i == 0 else f'{n}-v{i + 1}'}](../{quote(f)})" for i, f in enumerate(fs))


def build(files, cls):
    by_cat = defaultdict(list)
    for n, cats in cls.items():
        if n in files:
            for c in cats:
                by_cat[c].append(n)
    done = [n for n in files if n in cls]
    missing = sorted(n for n in files if n not in cls)
    nfiles = sum(len(files[n]) for n in done)

    L = ["# LeetCode 題型分佈與進度總覽\n",
         "> 此檔由 `review/build_progress.py` 自動產生，請勿手動編輯；要修改分類請改 `review/classification.json` 後重新執行腳本。",
         f"> 統計範圍：已分類 **{len(done)} 題**（共 {nfiles} 個解答檔，同一題的多個版本只算一題）。",
         "> 一題用到多種技巧時，會同時出現在每個相關題型中，所以各題型題數加總會大於總題數。",
         "> 分類依據：LeetCode 題目內容 ＋ 我在檔案中實際寫的解法（包含註解中的其他解法）。",
         "> 點擊題號可直接開啟該題的解答檔；`-v2` 表示同一題的第二個版本檔案。",
         "> 題數為 0 的題型是面試常見、但目前還沒寫過的類型。",
         "> 各題型該如何判斷，請看 [Study-Notes.md](Study-Notes.md)。\n"]
    if missing:
        L.append("> ⚠️ 尚未分類：" + " ".join(link(files, n) for n in missing) + "\n")

    L += ["## 題數總覽\n",
          "| 大類 | 題型 | 題數 |", "|---|---|---:|"]
    for g, cats in GROUPS:
        for k, name in cats:
            L.append(f"| {g} | {name} | {len(by_cat[k])} |")
    L.append("")
    for g, cats in GROUPS:
        L += [f"## {g}\n", "| 題型 | 我寫過的題號 | 題數 |", "|---|---|---:|"]
        for k, name in cats:
            nums = sorted(by_cat[k])
            L.append(f"| {name} | {' '.join(link(files, n) for n in nums)} | {len(nums)} |")
        L.append("")

    with open(OUT, "w", encoding="utf-8") as fp:
        fp.write("\n".join(L))
    print(f"已更新 {os.path.relpath(OUT, REPO)}：{len(done)} 題已分類，{len(missing)} 題待分類")


if __name__ == "__main__":
    files, cls = load()
    sys.exit(check(files, cls) if "--check" in sys.argv else build(files, cls))
