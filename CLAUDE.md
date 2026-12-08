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
