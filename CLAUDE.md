# CLAUDE.md

這是我（使用者）的 LeetCode 個人刷題紀錄。每個檔案保存我當時寫出、已通過的解法，以及我對解題思路與複雜度的說明。這個 repo 的最終目的是**幫助我複習**，未來會請你在這裡做分析、統整、整理複習資料等工作。

請用**繁體中文**回覆。

## 專案結構

- 所有解答都放在根目錄，沒有子資料夾。語言有 C++（`.cpp`，較早期、數量較多）和 Python（`.py`，近期主要使用）。
- [Note.md](Note.md)：C++ STL 常用資料結構速查表，以及 Monotonic、Binary Search、DFS、Tree Traversal 等演算法筆記。
- [README.md](README.md)：連到外部 Google Sheet 刷題紀錄（你無法存取，不要假設裡面的內容）。

## 檔案命名

- 標準格式：`<題號>. <LeetCode 題目英文名>.<副檔名>`，例如 `57. Insert Interval.py`。
- 已存在的例外（**不要擅自改名**）：
  - 舊格式，用 `.` 和 `-` 連接：如 `295.Find-Median-from-Data-Stream.cpp`、`220.Contains-Duplicate-III.cpp`
  - 同一題有多個版本：如 `215. Kth Largest Element in an Array ver2.cpp`、`236. Lowest Common Ancestor of a Binary Tree(ver2).cpp`
  - 題名後有補充：如 `18. 4Sum(KSum).cpp`
- 檔名中的題號才是題目的唯一識別。做統計時，同題號的多個檔案算同一題。
- 新增檔案一律用標準格式。

## 解答檔內容格式

程式碼是直接貼到 LeetCode 送出的形式：只有 `class Solution`（或設計題的 class），沒有 `main`、測試碼，Python 也通常不寫 import（依賴 LeetCode 環境預設匯入的 `Counter`、`heapq` 等）。

**檔案上方**放最終採用的解法；**檔案尾端**用註解說明解題思路與複雜度。若一題有多種解法，其他解法連同各自的說明放在後面的註解區塊。

C++（說明多用中文）：

```cpp
class Solution { ... };

/*
comment:
解題思路……

Time: O(n)
Space: O(n)
*/

/*
algo 2: <方法名稱>
    <程式碼>
comment:
……
時間複雜度：……
*/
```

Python（說明多用英文）：

```python
class Solution: ...

"""
Comment:
I use ... to solve it ...
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(n)
"""

"""
Algo 1:
class Solution: ...
"""
```

注意格式並不完全一致：`comment` / `Comment` 大小寫混用，複雜度有時是全形 `Ｏ(...)`、有時是半形 `O(...)`，少數舊檔案沒有註解或沒寫複雜度。解析時要能容忍這些差異。

## 修改原則

- 這些檔案是我的學習紀錄。**沒有我要求時，不要改寫、重構或「優化」既有的解法和註解**。
- 發現錯誤（解法有 bug、複雜度分析錯誤、說明不清楚）時，先指出問題並提出建議，等我同意再修改。
- 幫我新增題目時，依照上面的命名與註解格式，並配合該語言既有的註解風格。
- Commit 訊息依照既有慣例：`Create <檔名>`，例如 `Create 57. Insert Interval.py`。

## 分析與複習工作

- 檔案裡沒有題目分類、難度、日期等標籤：
  - 題型或演算法分類（如 DP、Graph、Sliding Window）要從程式碼與註解推斷。
  - 難度要依你對 LeetCode 的了解判斷，不確定時要標明。
  - 寫題時間可從 `git log` 取得，但要注意大量早期檔案可能是批次上傳的，commit 日期不一定等於實際寫題的時間。
- 我寫的複雜度不一定正確，引用前要自己驗證；兩者不同時要指出來。
- 整理、統計、複習清單等產出物請寫成**新的檔案**（例如放在 `review/` 資料夾），不要寫進既有的解答檔。
- 提到某題時，附上可點擊的檔案連結，方便我直接打開。

## 題型進度檔維護（review/Progress-by-Topic.md）

[review/Progress-by-Topic.md](review/Progress-by-Topic.md) 是題型分佈與刷題進度總覽，**必須和題目檔案保持同步**。

- 這份檔案由 [review/build_progress.py](review/build_progress.py) 產生，**不要手動編輯**。分類資料存在 [review/classification.json](review/classification.json)（題號 → 題型 key 清單）。題型的 key 和名稱定義在腳本的 `GROUPS`。
- 我通常直接在 GitHub 網頁上新增題目，所以本機可能比 remote 舊。`.claude/settings.json` 的 SessionStart hook 會在每次開啟 Claude Code 時執行 `build_progress.py --check`，有未分類的題目就會提示。
- 收到提示，或在其他情況下新增、刪除了題目時，依以下流程處理：
  1. 讀該題的程式碼和註解（包含註解中的其他解法），判斷它屬於哪些題型。一題可以有多個題型，只能用 `GROUPS` 裡已有的 key。
  2. 把題號和題型 key 加進 `classification.json`；題目檔已刪除的話就移除對應的題號。
  3. 執行 `python3 review/build_progress.py` 重新產生 Progress-by-Topic.md。
  4. 簡短回報新增了哪些題號、各歸到哪些題型，並詢問是否要 commit 和 push。commit 訊息格式：`Update Progress-by-Topic.md`。
- 如果需要新增或調整題型，修改 `GROUPS` 後重新執行腳本，並同步更新 Study-Notes.md 的「題型判斷方法」。

## 重點筆記（review/Study-Notes.md）

[review/Study-Notes.md](review/Study-Notes.md) 是我的刷題重點筆記，目前放各題型的判斷方法（每個題型三句話以內，精簡易懂），未來會陸續加入更多統整、分析和補充。

- 這份檔案**手動維護**，不是腳本產生的。新增內容時保留既有段落，依主題加新的 `##` 章節。
- 和 Progress-by-Topic.md 的分工：進度、題數、題號放 Progress-by-Topic.md；觀念、判斷方法、心得放 Study-Notes.md。
- [review/Study-Notes.html](review/Study-Notes.html) 是 Study-Notes.md 的 HTML 閱讀版，由 [review/build_notes_html.py](review/build_notes_html.py) 產生，**不要手動編輯**。每次修改 Study-Notes.md 後，都要執行 `python3 review/build_notes_html.py` 重新產生 HTML，並和 MD 一起 commit，避免兩者不同步。
- HTML 裡每個題型的互動動畫寫在 [review/notes_viz.js](review/notes_viz.js)，標題和動畫的對應寫在 build_notes_html.py 的 `VIZ_MAP`。改了 Study-Notes.md 的標題時要同步更新 `VIZ_MAP`（腳本會對找不到的標題印出警告）；新增題型時，視需要在 notes_viz.js 加動畫並登記到 `VIZ_MAP`。
