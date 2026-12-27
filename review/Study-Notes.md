# LeetCode 刷題重點筆記

> 刷題的重點、判斷方法、統整與補充。此檔**手動維護**，不會被腳本覆蓋。
> 各題型寫過哪些題、題數多少，請看 [Progress-by-Topic.md](Progress-by-Topic.md)。

## 題型判斷方法

遇到新題目時，用下面的線索判斷該用哪種題型。

### 陣列、字串與雜湊

| 題型 | 判斷方法 |
|---|---|
| 陣列與雜湊表 (Array & Hashing) | 要快速查「某個值出現過沒、出現幾次、在哪裡」，就用 Hash Map / Set 換取 O(1) 查找。看到「配對、計數、分組、去重」幾乎都是它。 |
| 字串處理 (String) | 題目核心是逐字元比對、轉換或組合字串，沒有更進階的結構。通常一次掃描加上計數陣列或雙指標即可。 |
| 原地雜湊 / Cyclic Sort | 數值範圍是 1~n（或 0~n），又要求 O(1) 額外空間找缺失或重複的數。把「值」當成「索引」，用交換歸位或標記負號。 |
| 字串匹配 (KMP / Rabin-Karp) | 要在長字串中找子字串或重複模式，暴力 O(nm) 太慢。用 KMP 的失配表或滾動雜湊做到 O(n+m)。 |

### 指標與區間

| 題型 | 判斷方法 |
|---|---|
| 雙指標 (Two Pointers) | 陣列已排序（或可以排序），要找一對/一組滿足條件的元素，或要原地調整陣列。左右夾擠或同向一快一慢兩個指標，把 O(n²) 降成 O(n)。 |
| 快慢指標 (Fast & Slow Pointers) | 鏈結串列（或「值即下一個位置」的陣列）中要找環、找中點、找倒數第 k 個。快指標一次走兩步、慢指標走一步。 |
| 滑動視窗 (Sliding Window) | 問「最長 / 最短 / 計數的連續子陣列或子字串」且條件可以隨左右邊界增減維護。右指標擴張、條件不合就收縮左指標。 |
| 前綴和 (Prefix Sum) | 需要反覆查詢區間和，或要找「和為 k 的子陣列」。先算前綴和，區間和 = pre[j] - pre[i]，常搭配 Hash Map 記錄出現過的前綴和。 |
| 區間問題 (Intervals) | 輸入是一堆 [start, end]，要合併、插入、求交集或最少移除。先依起點或終點排序，再線性掃描比較相鄰區間。 |
| 掃描線 / 差分陣列 (Sweep Line) | 要算「同一時間最多重疊幾個」或對區間做大量加減。把區間拆成 +1 / -1 的事件點，排序後掃描累加。 |

### 堆疊、佇列與堆積

| 題型 | 判斷方法 |
|---|---|
| 堆疊 (Stack) | 需要「後進先出」：括號配對、運算式求值、路徑化簡、巢狀結構。遇到要回頭處理最近一個未完成項目，就用 Stack。 |
| 單調堆疊 / 單調佇列 (Monotonic Stack / Queue) | 問「下一個（前一個）更大 / 更小的元素」用單調堆疊。問「滑動視窗內的最大 / 最小值」用單調雙端佇列，均攤 O(n)。 |
| 堆積 / 優先佇列 (Heap / Priority Queue) | 反覆需要取「目前最大 / 最小」的元素，或求「前 K 個 / 第 K 個」。動態資料流的中位數則用大小兩個堆。 |

### 二分搜尋與排序

| 題型 | 判斷方法 |
|---|---|
| 二分搜尋 (Binary Search) | 資料有序，或答案具有單調性（x 可行則更大的 x 也可行）。看到 O(log n) 要求、「最小的最大值 / 最大的最小值」就對答案二分。 |
| 排序 / Quick Select / Bucket Sort | 排序後問題明顯變簡單，或只需要第 K 大而不需要全部排好。值域小或依頻率分組時用 Bucket Sort 做到 O(n)。 |
| 有序集合 (Ordered Set / TreeMap) | 需要邊插入刪除、邊查詢「比 x 大的最小值」或維持排序。C++ 用 set / map / multiset 的 lower_bound，Python 可用 SortedList。 |

### 鏈結串列與設計

| 題型 | 判斷方法 |
|---|---|
| 鏈結串列 (Linked List) | 輸入就是 ListNode，要反轉、合併、重排、刪除節點。善用 dummy head 與多個指標，注意斷鏈與接回的順序。 |
| 資料結構設計 (Design) | 題目要你實作一個 class 並讓多個操作都達到指定複雜度。拆解每個操作的需求，組合 Hash Map、Linked List、Heap 等結構。 |

### 樹

| 題型 | 判斷方法 |
|---|---|
| 二元樹遍歷 (Tree DFS / BFS) | 輸入是 TreeNode，答案可由左右子樹的結果組合出來就用遞迴 DFS。要逐層處理（每層平均、最左節點）就用 BFS。 |
| 二元搜尋樹 (BST) | 題目給 BST，就利用「左 < 根 < 右」與「中序遍歷為遞增」的性質。搜尋、第 K 小、驗證、修剪都靠這兩點。 |
| 樹形 DP (Tree DP) | 每個節點的答案要從子樹回傳多個狀態（選 / 不選、經過 / 不經過）。後序 DFS 回傳狀態，同時更新全域最佳解。 |
| 前綴樹 (Trie) | 大量字串要做前綴查詢、字典匹配或萬用字元搜尋。把字串逐字元存成樹，查詢時間只和字串長度有關。 |
| 線段樹 / 樹狀陣列 (Segment Tree / BIT) | 陣列會被修改，同時又要頻繁查詢區間和 / 區間最值。單點修改與區間查詢都要 O(log n) 時使用。 |

### 圖

| 題型 | 判斷方法 |
|---|---|
| 圖的遍歷 (Graph / Grid DFS & BFS) | 題目有節點與邊，或是二維網格的連通區塊（島嶼、區域）。用 DFS / BFS 走訪並以 visited 去重，也可判斷二分圖或找環。 |
| BFS 最短路徑 (無權重) | 每一步的代價都相同，問「最少幾步」到達目標。從起點（或多個起點同時）做 BFS，第一次到達即為最短。 |
| 拓撲排序 (Topological Sort) | 題目有先後依賴關係（課程、任務），要判斷能否完成或給出順序。用入度 BFS (Kahn) 或 DFS 偵測有向環。 |
| 並查集 (Union Find) | 要動態合併集合並判斷兩點是否連通，或找出造成環的那條邊。搭配路徑壓縮與按秩合併，幾乎 O(1)。 |
| 加權最短路徑 (Dijkstra / Bellman-Ford) | 邊有權重，要求最短距離或最低成本。非負權重用 Dijkstra（最小堆）；有步數限制或負權重用 Bellman-Ford。 |
| 最小生成樹 (MST: Prim / Kruskal) | 要用最小總成本把所有點連起來。Prim 從一點用最小堆擴張；Kruskal 把邊排序後用並查集挑邊。 |
| 進階圖論 (Euler Path / Tarjan) | 要「每條邊恰好走一次」用 Euler Path（Hierholzer）。要找「拿掉後會斷開的關鍵邊或點」用 Tarjan 求橋與割點。 |

### 搜尋與分治

| 題型 | 判斷方法 |
|---|---|
| 回溯 (Backtracking) | 要列出「所有」組合、排列、子集或切割方式。做選擇、遞迴、撤銷選擇，並用剪枝減少搜尋。 |
| 分治 (Divide and Conquer) | 問題能切成獨立的子問題，再把子答案合併。例如依根節點切開陣列建樹、依運算子切開算式。 |

### 動態規劃

| 題型 | 判斷方法 |
|---|---|
| 一維 DP (1D DP) | 答案可由前面幾個位置的答案推出（爬樓梯、打家劫舍、LIS）。定義 dp[i] 的意義，寫出轉移式，再考慮空間壓縮。 |
| 二維 DP (Grid / 雙字串 DP) | 在網格中走路徑，或比較兩個字串（LCS、編輯距離、正規表達式）。dp[i][j] 代表兩個維度各處理到 i、j 時的答案。 |
| 背包 DP (Knapsack) | 從一堆物品中選，使總和剛好或不超過某目標，問可不可以、有幾種、最少幾個。0/1 背包容量倒序迴圈，完全背包正序迴圈。 |
| 狀態機 DP (State Machine) | 每天（每步）處於幾種狀態之一（持有、賣出、冷凍期），狀態之間有轉換規則。每個狀態各開一個 dp，按規則互相轉移。 |
| 區間 DP (Interval DP) | 答案取決於子區間 [i, j] 如何切分或合併（戳氣球、回文子序列）。從短區間往長區間推，枚舉切點。 |
| 狀態壓縮 (Bitmask DP / BFS) | n 很小（約 ≤ 20），需要記錄「哪些元素已使用 / 已拜訪」。用一個整數的二進位位元表示集合當作狀態。 |

### 貪心、數學與位元

| 題型 | 判斷方法 |
|---|---|
| 貪心 (Greedy) | 每一步都選當下最好的，而且可以證明不會影響之後的最佳解。常見於排序後挑選、跳躍可達範圍、排程。 |
| 數學 (Math & Number Theory) | 題目涉及數字性質、進位制、質數、溢位、幾何斜率等。先找規律或公式，通常不需要複雜資料結構。 |
| 位元運算 (Bit Manipulation) | 要求 O(1) 空間找唯一數、或操作二進位位元。記住 XOR 抵銷、n & (n-1) 去掉最低位的 1、位移等技巧。 |
| 博弈 (Game Theory) | 兩人輪流、都採最佳策略，問先手能否獲勝或最多拿多少。用 DP 記錄「目前玩家領先的分數」，或找必勝必敗的規律。 |
| 矩陣與模擬 (Matrix & Simulation) | 題目要你照規則一步步操作，或在二維矩陣上做轉換、對角線檢查。重點在把規則與邊界條件寫清楚。 |

## 演算法模板（Pseudo-code）

每個題型一個模板：**一句話核心** → **pseudo-code** → **關鍵點**，最後附上寫過的例題。pseudo-code 採 Python 風格，只保留骨架，`# 註解` 是要依題目替換的地方。

### 陣列、字串與雜湊

#### 陣列與雜湊表 (Array & Hashing)

> **這類題在問什麼**：在一堆資料裡「找配對、數次數、分組、去重」，暴力要兩層迴圈。
>
> **舉例**：`nums = [2,7,11,15]`, `target = 9`，哪兩個數加起來是 9？→ 2 和 7，回傳索引 `[0,1]`。（[1. Two Sum](../1.%20Two%20Sum.cpp)）

核心：用空間換時間，把「找」從 O(n) 變 O(1)。

```python
seen = {}                         # 值 -> 索引 / 次數 / 分組
for i, x in enumerate(nums):
    if target - x in seen:        # 查「需要的另一半」出現過沒
        return [seen[target - x], i]
    seen[x] = i
```

- 分組題的 key 要「同組的元素算出來一樣」：排序後的字串、字母計數 tuple。
- 例題：[1. Two Sum](../1.%20Two%20Sum.cpp)、[49. Group Anagrams](../49.%20Group%20Anagrams.cpp)、[128. Longest Consecutive Sequence](../128.%20Longest%20Consecutive%20Sequence.cpp)

#### 字串處理 (String)

> **這類題在問什麼**：對字串逐字元比對、計數或轉換，例如異位詞、回文、字元統計。
>
> **舉例**：`"babad"` 裡最長的回文子字串是什麼？→ `"bab"`（或 `"aba"`）。（[5. Longest Palindromic Substring](../5.%20Longest%20Palindromic%20Substring.py)）

核心：一次掃描，搭配計數陣列或雙指標。

```python
cnt = [0] * 26
for c in s: cnt[ord(c) - ord('a')] += 1
for c in t: cnt[ord(c) - ord('a')] -= 1
return all(v == 0 for v in cnt)   # 例：判斷是否為 anagram
```

- 回文題常用「從中心往外擴」：每個位置各試一次奇數長度、一次偶數長度的中心。
- 例題：[242. Valid Anagram](../242.%20Valid%20Anagram.cpp)、[5. Longest Palindromic Substring](../5.%20Longest%20Palindromic%20Substring.py)、[647. Palindromic Substrings](../647.%20Palindromic%20Substrings.cpp)

#### 原地雜湊 / Cyclic Sort

> **這類題在問什麼**：陣列的數字剛好落在 1~n（或 0~n），要找「缺了哪個、重複了哪個」，而且限制 O(1) 額外空間。
>
> **舉例**：`[1,3,4,2,2]` 有 n+1 個數、值都在 1~4，哪個重複？→ 2。（[287. Find the Duplicate Number](../287.%20Find%20the%20Duplicate%20Number.cpp)）

核心：值域是 1~n，就把「值 x」放回「索引 x-1」。

```python
i = 0
while i < n:
    j = nums[i] - 1               # nums[i] 應該待的位置
    if 0 <= j < n and nums[i] != nums[j]:
        nums[i], nums[j] = nums[j], nums[i]   # 換過去，i 不動繼續檢查
    else:
        i += 1
for i in range(n):
    if nums[i] != i + 1:          # 歸位失敗的位置 → 缺失 / 重複的數
        ...
```

- 另一種寫法：看到值 x 就把 `nums[abs(x)-1]` 標成負數，之後掃到正數的位置就是缺失的數。
- 例題：[268. Missing Number](../268.%20Missing%20Number.cpp)、[287. Find the Duplicate Number](../287.%20Find%20the%20Duplicate%20Number.cpp)、[645. Set Mismatch](../645.%20Set%20Mismatch.cpp)

#### 字串匹配 (KMP / Rabin-Karp)

> **這類題在問什麼**：在長字串 text 裡找短字串 pattern 出現的位置，或判斷字串是不是由某個片段重複組成。
>
> **舉例**：`text = "sadbutsad"`, `pattern = "sad"`，第一次出現在哪？→ 索引 0。（經典題：28. Find the Index of the First Occurrence in a String）

核心：失配時不從頭比，跳到「已匹配部分的最長相同前後綴」。

```python
# lps[i] = p[:i+1] 的最長相同前後綴長度
lps, j = [0] * m, 0
for i in range(1, m):
    while j > 0 and p[i] != p[j]: j = lps[j - 1]
    if p[i] == p[j]: j += 1
    lps[i] = j

j = 0
for i in range(n):                # 在 text 中找 pattern
    while j > 0 and t[i] != p[j]: j = lps[j - 1]
    if t[i] == p[j]: j += 1
    if j == m:
        找到，起點 = i - m + 1
        j = lps[j - 1]
```

- Rabin-Karp：把長度 m 的視窗算成 hash，每移一格 O(1) 更新，hash 相同再逐字確認。

### 指標與區間

#### 雙指標 (Two Pointers)

> **這類題在問什麼**：在（排序過的）陣列裡找一對或一組數字滿足條件，或原地搬移、刪除元素。
>
> **舉例**：柱子高度 `[1,8,6,2,5,4,8,3,7]`，挑兩根當容器的兩壁，最多裝多少水？→ 49（第 2 根和第 9 根）。（[11. Container With Most Water](../11.%20Container%20With%20Most%20Water.cpp)）

核心：利用有序性，每次移動一個指標都能排除一批不可能的答案。

```python
# 相向：已排序陣列找兩數和
l, r = 0, n - 1
while l < r:
    s = nums[l] + nums[r]
    if s == target: return [l, r]
    elif s < target: l += 1       # 太小 → 左邊右移
    else: r -= 1                  # 太大 → 右邊左移

# 同向：原地保留符合條件的元素
slow = 0
for fast in range(n):
    if 要保留 nums[fast]:
        nums[slow] = nums[fast]; slow += 1
```

- 3Sum / 4Sum = 排序 + 固定前面幾個數 + 剩下兩個用相向雙指標，記得跳過重複值。
- 例題：[11. Container With Most Water](../11.%20Container%20With%20Most%20Water.cpp)、[15. 3Sum](../15.%203Sum.cpp)、[18. 4Sum(KSum)](../18.%204Sum%28KSum%29.cpp)、[283. Move Zeroes](../283.%20Move%20Zeroes.cpp)

#### 快慢指標 (Fast & Slow Pointers)

> **這類題在問什麼**：鏈結串列（或「值就是下一個位置」的陣列）裡判斷有沒有環、找環的入口、找中點或倒數第 k 個。
>
> **舉例**：串列 `3 → 2 → 0 → -4`，而 -4 又指回 2，有沒有環？→ 有，入口是 2。（[141. Linked List Cycle](../141.%20Linked%20List%20Cycle.cpp)）

核心：快的一次兩步、慢的一次一步，有環就一定會相遇。

```python
slow = fast = head
while fast and fast.next:
    slow, fast = slow.next, fast.next.next
    if slow is fast:              # 有環
        slow = head               # 找環的入口：一個回到起點，兩個都一次一步
        while slow is not fast:
            slow, fast = slow.next, fast.next
        return slow
# 沒環時迴圈結束，slow 停在中點
```

- 倒數第 k 個：先讓 fast 走 k 步，再兩個一起走，fast 到底時 slow 就是答案。
- 例題：[141. Linked List Cycle](../141.%20Linked%20List%20Cycle.cpp)、[287. Find the Duplicate Number](../287.%20Find%20the%20Duplicate%20Number.cpp)、[19. Remove Nth Node From End of List](../19.%20Remove%20Nth%20Node%20From%20End%20of%20List.cpp)、[143. Reorder List](../143.%20Reorder%20List.py)

#### 滑動視窗 (Sliding Window)

> **這類題在問什麼**：在陣列或字串裡找一段「連續」的區間，要它最長、最短，或數有幾段符合條件。
>
> **舉例**：`"abcabcbb"` 裡最長、沒有重複字元的子字串多長？→ `"abc"`，答案 3。（[3. Longest Substring Without Repeating Characters](../3.%20Longest%20Substring%20Without%20Repeating%20Characters.py)）

核心：右邊一直擴張，不合法就收縮左邊，每個元素最多進出一次。

```python
left = 0
for right in range(n):
    把 s[right] 加進視窗狀態       # 例：cnt[s[right]] += 1
    while 視窗不合法:
        把 s[left] 移出視窗狀態
        left += 1
    ans = max(ans, right - left + 1)   # 求「最長」：收縮完後更新

# 求「最短」：改成 while 視窗合法: 更新 ans = min(...)；移出 s[left]
```

- 固定長度 k 的視窗：加入 right、移出 right - k，不需要 while。
- 「恰好 K 個」通常要換成 `atMost(K) - atMost(K-1)`。
- 例題：[3. Longest Substring Without Repeating Characters](../3.%20Longest%20Substring%20Without%20Repeating%20Characters.py)、[76. Minimum-Window-Substring](../76.%20Minimum-Window-Substring.cpp)、[424. Longest Repeating Character Replacement](../424.%20Longest%20Repeating%20Character%20Replacement.py)、[567. Permutation in String](../567.%20Permutation%20in%20String.py)

#### 前綴和 (Prefix Sum)

> **這類題在問什麼**：反覆問「某一段的總和是多少」，或要數「總和剛好等於 k 的連續子陣列」有幾個。
>
> **舉例**：`nums = [1,1,1]`, `k = 2`，和為 2 的連續子陣列有幾個？→ `[1,1]` 出現兩次，答案 2。（[560. Subarray Sum Equals K](../560.%20Subarray%20Sum%20Equals%20K.py)）

核心：區間和 = 兩個前綴和相減，找「和為 k」就變成找「前面有沒有 pre - k」。

```python
count = {0: 1}                    # 前綴和 0 出現過 1 次（空前綴）
pre = ans = 0
for x in nums:
    pre += x
    ans += count.get(pre - k, 0)  # 有幾個起點使區間和 = k
    count[pre] = count.get(pre, 0) + 1
```

- 0/1 個數相等：把 0 當 -1，就變成「和為 0 的最長子陣列」，hash 改存第一次出現的索引。
- 例題：[560. Subarray Sum Equals K](../560.%20Subarray%20Sum%20Equals%20K.py)、[525. Contiguous Array](../525.%20Contiguous%20Array.cpp)、[238. Product of Array Except Self](../238.%20Product%20of%20Array%20Except%20Self.cpp)

#### 區間問題 (Intervals)

> **這類題在問什麼**：輸入是一堆 `[start, end]`，要合併重疊的、插入新的，或最少刪掉幾個讓它們不重疊。
>
> **舉例**：`[[1,3],[2,6],[8,10]]` 合併重疊區間 → `[[1,6],[8,10]]`。（[56. Merge Intervals](../56.%20Merge%20Intervals.py)）

核心：先排序，再和「目前最後一個區間」比較。

```python
intervals.sort(key=lambda x: x[0])        # 合併：依起點排序
res = [intervals[0]]
for s, e in intervals[1:]:
    if s <= res[-1][1]:                   # 重疊 → 合併
        res[-1][1] = max(res[-1][1], e)
    else:
        res.append([s, e])
```

- 「最少移除 / 最多不重疊 / 最少箭數」：改成**依終點排序**，貪心保留結束最早的區間。
- 例題：[56. Merge Intervals](../56.%20Merge%20Intervals.py)、[57. Insert Interval](../57.%20Insert%20Interval.py)、[435. Non-overlapping Intervals](../435.%20Non-overlapping%20Intervals.cpp)、[452. Minimum Number of Arrows to Burst Balloons](../452.%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.cpp)

#### 掃描線 / 差分陣列 (Sweep Line)

> **這類題在問什麼**：很多區間同時存在，問「同一時間最多有幾個重疊」，或要對很多段區間做加減。
>
> **舉例**：會議時間 `[[0,30],[5,10],[15,20]]`，最少要幾間會議室？→ 0~30 和 5~10 同時進行，答案 2。（經典題：253. Meeting Rooms II）

核心：區間拆成「開始 +1、結束 -1」兩個事件，依時間掃過去累加。

```python
events = []
for s, e in intervals:
    events += [(s, +1), (e, -1)]
events.sort()                     # 同時間時 -1 排在 +1 前（區間是 [s, e) 時）
cur = best = 0
for t, d in events:
    cur += d
    best = max(best, cur)         # 同時重疊的最大數量

# 差分陣列：對 [l, r] 全部加 v
diff[l] += v; diff[r + 1] -= v
最後對 diff 做前綴和就是每個位置的值
```

### 堆疊、佇列與堆積

#### 堆疊 (Stack)

> **這類題在問什麼**：東西有「開始、結束」的成對關係（括號、標籤、路徑），最近開始的要最先結束。
>
> **舉例**：`"([)]"` 括號是否合法？→ 不合法，`(` 還沒關就先遇到 `]`。（[20. Valid Parentheses](../20.%20Valid%20Parentheses.cpp)）

核心：遇到「開始」就 push，遇到「結束」就 pop 出最近一個來配對。

```python
pair = {')': '(', ']': '[', '}': '{'}
stack = []
for c in s:
    if c in pair:
        if not stack or stack.pop() != pair[c]: return False
    else:
        stack.append(c)
return not stack
```

- 運算式求值：數字 push，遇到運算子就 pop 兩個算完再 push 回去。
- 例題：[20. Valid Parentheses](../20.%20Valid%20Parentheses.cpp)、[150. Evaluate Reverse Polish Notation](../150.%20Evaluate%20Reverse%20Polish%20Notation.py)、[71. Simplify Path](../71.%20Simplify%20Path.cpp)

#### 單調堆疊 / 單調佇列 (Monotonic Stack / Queue)

> **這類題在問什麼**：對每個元素問「右邊（或左邊）第一個比我大 / 小的是誰」，或求滑動視窗內的最大值。
>
> **舉例**：氣溫 `[73,74,75,71,69,72,76,73]`，每天要等幾天才會變暖？→ `[1,1,4,2,1,1,0,0]`。（[739. Daily Temperatures](../739.%20Daily%20Temperatures.cpp)）

核心：新元素進來時，把「再也不可能成為答案」的元素從尾端踢掉。

```python
# 下一個更大元素：stack 存索引，對應的值由底到頂遞減
res = [-1] * n
stack = []
for i in range(n):
    while stack and nums[stack[-1]] < nums[i]:
        res[stack.pop()] = nums[i]   # i 就是被 pop 那個元素的「下一個更大」
    stack.append(i)

# 視窗最大值：deque 存索引，對應的值遞減，隊頭就是最大值
dq = deque()
for i in range(n):
    while dq and nums[dq[-1]] <= nums[i]: dq.pop()
    dq.append(i)
    if dq[0] <= i - k: dq.popleft()       # 隊頭過期
    if i >= k - 1: ans.append(nums[dq[0]])
```

- 環狀陣列：跑 `range(2n)`，用 `i % n` 取值。
- 例題：[739. Daily Temperatures](../739.%20Daily%20Temperatures.cpp)、[503. Next Greater Element II](../503.%20Next%20Greater%20Element%20II.cpp)、[239. Sliding Window Maximum](../239.%20Sliding%20Window%20Maximum.cpp)、[1696. Jump Game VI](../1696.%20Jump%20Game%20VI.cpp)

#### 堆積 / 優先佇列 (Heap / Priority Queue)

> **這類題在問什麼**：要一直拿「目前最大 / 最小」的元素，或求第 K 大、前 K 個、資料流的中位數。
>
> **舉例**：`[3,2,1,5,6,4]` 裡第 2 大的數是多少？→ 5。（[215. Kth Largest Element in an Array ver2](../215.%20Kth%20Largest%20Element%20in%20an%20Array%20ver2.cpp)）

核心：要「第 K 大」就維持一個大小 K 的**小**頂堆，堆頂就是答案。

```python
heap = []
for x in nums:
    heappush(heap, x)
    if len(heap) > k: heappop(heap)   # 踢掉最小的，留下最大的 k 個
return heap[0]                        # 第 k 大

# 資料流中位數：左邊大頂堆（存負數）放較小的一半，右邊小頂堆放較大的一半
# 每次插入後平衡，讓 len(left) == len(right) 或多 1
```

- Python 只有小頂堆，大頂堆就存 `-x`；要依多個欄位排序就存 tuple。
- 例題：[215. Kth Largest Element in an Array ver2](../215.%20Kth%20Largest%20Element%20in%20an%20Array%20ver2.cpp)、[703. Kth Largest Element in a Stream](../703.%20Kth%20Largest%20Element%20in%20a%20Stream.py)、[295.Find-Median-from-Data-Stream](../295.Find-Median-from-Data-Stream.cpp)、[621. Task Scheduler](../621.%20Task%20Scheduler.py)

### 二分搜尋與排序

#### 二分搜尋 (Binary Search)

> **這類題在問什麼**：在有序的資料裡找某個值或邊界；或答案落在一個範圍內，而且「x 可以的話比 x 大也都可以」。
>
> **舉例**：香蕉堆 `[3,6,7,11]`，8 小時內要吃完，每小時最少要吃幾根？→ 4。（[875. Koko Eating Bananas](../875.%20Koko%20Eating%20Bananas.py)）

核心：答案有單調性（左邊全不行、右邊全行），二分找「第一個行的位置」。

```python
lo, hi = 最小可能答案, 最大可能答案
while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid):        # mid 可行 → 答案在 mid 或更左
        hi = mid
    else:              # mid 不可行 → 答案在右邊
        lo = mid + 1
return lo              # 第一個 ok 的值
```

- 在陣列找值時 `ok(mid)` 就是 `nums[mid] >= target`（等同 `bisect_left`）。
- 對答案二分：寫一個 `ok(x)` 檢查「答案是 x 時做不做得到」，通常是 O(n) 貪心。
- 旋轉陣列：先判斷 `mid` 落在哪一段有序的部分，再決定往哪邊縮。
- 例題：[34. Find First and Last Position of Element in Sorted Array](../34.%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.cpp)、[33. Search in Rotated Sorted Array](../33.%20Search%20in%20Rotated%20Sorted%20Array.cpp)、[875. Koko Eating Bananas](../875.%20Koko%20Eating%20Bananas.py)、[1011. Capacity To Ship Packages Within D Days](../1011.%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.cpp)

#### 排序 / Quick Select / Bucket Sort

> **這類題在問什麼**：要排序、找第 K 大，或「前 K 個最常出現的」，但希望比完整排序更快。
>
> **舉例**：`[1,1,1,2,2,3]`，出現最多次的前 2 個數字？→ `[1,2]`。（[347. Top K Frequent Elements](../347.%20Top%20K%20Frequent%20Elements.cpp)）

核心：Quick Select 只往「第 K 個所在的那一邊」遞迴，平均 O(n)。

```python
def quick_select(l, r, k):           # 找第 k 小（k 從 0 開始）
    pivot = nums[random(l, r)]
    把 nums[l..r] 分成 < pivot、== pivot、> pivot 三段
    if k 在 < 段:  return quick_select(左段, k)
    if k 在 == 段: return pivot
    return quick_select(右段, k)

# Bucket Sort：依頻率分桶，頻率最多 n
buckets = [[] for _ in range(n + 1)]
for x, f in Counter(nums).items(): buckets[f].append(x)
從頻率高的桶往低的桶取，直到取滿 k 個
```

- 例題：[215. Kth Largest Element in an Array ver2](../215.%20Kth%20Largest%20Element%20in%20an%20Array%20ver2.cpp)、[347. Top K Frequent Elements](../347.%20Top%20K%20Frequent%20Elements.cpp)、[75. Sort Colors](../75.%20Sort%20Colors.cpp)

#### 有序集合 (Ordered Set / TreeMap)

> **這類題在問什麼**：資料一邊插入、一邊要查「比 x 小的最大值 / 比 x 大的最小值」，或維護一堆不重疊的區間。
>
> **舉例**：`[1,5,9,1,5,9]`, `indexDiff = 2`, `valueDiff = 3`，有沒有兩個數索引差 ≤ 2、值差 ≤ 3？→ 沒有，回傳 false。（[220.Contains-Duplicate-III](../220.Contains-Duplicate-III.cpp)）

核心：邊插入邊維持排序，O(log n) 查前驅 / 後繼。

```python
from sortedcontainers import SortedList
sl = SortedList()
for x in nums:
    i = sl.bisect_left(x - t)          # 第一個 >= x - t 的元素
    if i < len(sl) and sl[i] <= x + t: return True
    sl.add(x)
    if len(sl) > k: sl.remove(舊元素)   # 維持視窗大小
```

- C++ 對應：`set / multiset` 的 `lower_bound`、`upper_bound`。
- 例題：[220.Contains-Duplicate-III](../220.Contains-Duplicate-III.cpp)、[729. My Calendar](../729.%20My%20Calendar.cpp)、[715.Range-Module](../715.Range-Module.cpp)

### 鏈結串列與設計

#### 鏈結串列 (Linked List)

> **這類題在問什麼**：直接操作節點和 next 指標：反轉、合併、刪除、重新排列。
>
> **舉例**：`1 → 2 → 3 → 4 → 5` 反轉 → `5 → 4 → 3 → 2 → 1`。（[206. Reverse Linked List](../206.%20Reverse%20Linked%20List.cpp)）

核心：dummy head 處理頭節點變動；改指標前先存好 `next`。

```python
# 反轉
prev, cur = None, head
while cur:
    nxt = cur.next      # 1. 先存下一個
    cur.next = prev     # 2. 反轉指標
    prev, cur = cur, nxt
return prev

# dummy：頭節點可能被刪掉或改變時
dummy = ListNode(0, head)
cur = dummy
... 操作 cur.next ...
return dummy.next
```

- 重排、回文：快慢指標找中點 → 反轉後半段 → 合併或比較。
- 例題：[206. Reverse Linked List](../206.%20Reverse%20Linked%20List.cpp)、[21. Merge Two Sorted Lists](../21.%20Merge%20Two%20Sorted%20Lists.cpp)、[143. Reorder List](../143.%20Reorder%20List.py)、[234. Palindrome Linked List](../234.%20Palindrome%20Linked%20List.cpp)

#### 資料結構設計 (Design)

> **這類題在問什麼**：實作一個 class，要求幾個操作各自達到指定的時間複雜度（通常是 O(1)）。
>
> **舉例**：容量 2 的快取，依序 put(1)、put(2)、get(1)、put(3)，誰會被踢掉？→ 2，因為 1 剛被用過。（[146. LRU Cache](../146.%20LRU%20Cache.py)）

核心：先列出每個操作要求的複雜度，再挑能同時滿足的組合。

```
需要的操作                         → 結構
O(1) 查找                          → Hash Map
O(1) 刪除中間 + 維持順序           → Hash Map + 雙向鏈結串列（LRU）
O(1) 刪除 + O(1) 隨機取            → Hash Map(值 -> 索引) + 陣列，刪除時和最後一個交換
O(1) 取最小值                      → Stack 每格多存「目前最小」
取最大 / 最小、可插入               → Heap
有序查詢（前驅、後繼、區間）        → Ordered Set / 二分搜尋
```

- 例題：[146. LRU Cache](../146.%20LRU%20Cache.py)、[155. Min Stack](../155.%20Min%20Stack.cpp)、[380. Insert Delete GetRandom O(1)](../380.%20Insert%20Delete%20GetRandom%20O%281%29.cpp)、[295.Find-Median-from-Data-Stream](../295.Find-Median-from-Data-Stream.cpp)

### 樹

#### 二元樹遍歷 (Tree DFS / BFS)

> **這類題在問什麼**：在二元樹上算深度、路徑、翻轉，或一層一層處理節點。
>
> **舉例**：樹 `[3,9,20,null,null,15,7]` 的最大深度？→ 3（3 → 20 → 15）。（[104. Maximum Depth of Binary Tree](../104.%20Maximum%20Depth%20of%20Binary%20Tree.cpp)）

核心：DFS 想「我需要左右子樹回傳什麼」；BFS 用 queue 一次處理一層。

```python
# DFS（後序）：子樹回傳資訊，自己組合
def dfs(node):
    if not node: return 基本值
    L = dfs(node.left)
    R = dfs(node.right)
    return 用 L、R、node.val 組出答案     # 例：1 + max(L, R) 是深度

# BFS：逐層
q = deque([root])
while q:
    for _ in range(len(q)):              # 這一層有幾個就處理幾個
        node = q.popleft()
        處理 node
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
```

- 需要「從根往下傳」的資訊（路徑和、深度）就當參數傳進去（前序）。
- 例題：[104. Maximum Depth of Binary Tree](../104.%20Maximum%20Depth%20of%20Binary%20Tree.cpp)、[226. Invert Binary Tree](../226.%20Invert%20Binary%20Tree.cpp)、[236. Lowest Common Ancestor of a Binary Tree(ver2)](../236.%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%28ver2%29.cpp)、[637. Average of Levels in Binary Tree](../637.%20Average%20of%20Levels%20in%20Binary%20Tree.cpp)

#### 二元搜尋樹 (BST)

> **這類題在問什麼**：樹滿足「左子樹 < 根 < 右子樹」，要找第 K 小、找共同祖先、驗證或修剪。
>
> **舉例**：BST `[3,1,4,null,2]` 裡第 1 小的值？→ 1。（[230. Kth Smallest Element in a BST](../230.%20Kth%20Smallest%20Element%20in%20a%20BST.cpp)）

核心：中序遍歷是遞增序列；比根小往左、比根大往右。

```python
# 中序遍歷 = 由小到大
def inorder(node):
    if not node: return
    inorder(node.left)
    處理 node.val          # 第 K 小、檢查遞增、相鄰最小差
    inorder(node.right)

# 搜尋 / LCA：依大小決定走哪邊
while node:
    if p.val < node.val and q.val < node.val: node = node.left
    elif p.val > node.val and q.val > node.val: node = node.right
    else: return node      # 分岔點就是 LCA
```

- 例題：[230. Kth Smallest Element in a BST](../230.%20Kth%20Smallest%20Element%20in%20a%20BST.cpp)、[235. Lowest Common Ancestor of a Binary Search Tree](../235.%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.cpp)、[530. Minimum Absolute Difference in BST](../530.%20Minimum%20Absolute%20Difference%20in%20BST.cpp)、[669. Trim a Binary Search Tree](../669.%20Trim%20a%20Binary%20Search%20Tree.cpp)

#### 樹形 DP (Tree DP)

> **這類題在問什麼**：答案是樹上的某條路徑或某種選法，每個節點要綜合左右子樹的結果才能決定。
>
> **舉例**：樹 `[-10,9,20,null,null,15,7]` 裡和最大的路徑？→ 15 → 20 → 7，答案 42。（[124. Binary Tree Maximum Path Sum](../124.%20Binary%20Tree%20Maximum%20Path%20Sum.cpp)）

核心：每個節點回傳「多個狀態」給父節點，同時用全域變數記錄經過自己的最佳解。

```python
best = -inf
def dfs(node):
    if not node: return 0
    L = max(dfs(node.left), 0)      # 負的就不要
    R = max(dfs(node.right), 0)
    best = max(best, node.val + L + R)   # 以 node 為轉折點的路徑
    return node.val + max(L, R)          # 往上只能帶一條邊
```

- 回傳值 ≠ 答案：回傳的是「能接給父節點」的部分，答案另外更新。
- 詳見下方「DP 詳解 › 樹形 DP」。
- 例題：[124. Binary Tree Maximum Path Sum](../124.%20Binary%20Tree%20Maximum%20Path%20Sum.cpp)、[543. Diameter of Binary Tree](../543.%20Diameter%20of%20Binary%20Tree.cpp)、[337. House Robber III](../337.%20House%20Robber%20III.cpp)

#### 前綴樹 (Trie)

> **這類題在問什麼**：有一大堆單字，要快速查「這個字在不在」或「有沒有字以這個前綴開頭」。
>
> **舉例**：插入 `"apple"` 後，search(`"app"`) → false，startsWith(`"app"`) → true。（[208. Implement Trie (Prefix Tree)](../208.%20Implement%20Trie%20%28Prefix%20Tree%29.cpp)）

核心：每個節點是一個字元，從根往下走就是前綴。

```python
class TrieNode:
    children = {}          # 字元 -> TrieNode
    is_end = False

def insert(word):
    node = root
    for c in word:
        node = node.children.setdefault(c, TrieNode())
    node.is_end = True

def search(word):          # startsWith 就是最後不檢查 is_end
    node = root
    for c in word:
        if c not in node.children: return False
        node = node.children[c]
    return node.is_end
```

- 萬用字元 `.`：遇到時對所有 children 遞迴。
- 網格找多個單字：把字典建成 Trie，DFS 網格時同步在 Trie 上走，走不下去就剪枝。
- 例題：[208. Implement Trie (Prefix Tree)](../208.%20Implement%20Trie%20%28Prefix%20Tree%29.cpp)、[211. Design Add and Search Words Data Structure](../211.%20Design%20Add%20and%20Search%20Words%20Data%20Structure.py)、[212. Word Search II](../212.%20Word%20Search%20II.py)

#### 線段樹 / 樹狀陣列 (Segment Tree / BIT)

> **這類題在問什麼**：陣列會被修改，同時又要反覆查詢區間和（或區間最大值），兩種操作都要快。
>
> **舉例**：`[1,3,5]`：sumRange(0,2) = 9；update(1, 2) 後 sumRange(0,2) = 8。（[307. Range Sum Query - Mutable](../307.%20Range%20Sum%20Query%20-%20Mutable.cpp)）

核心：把區間拆成 O(log n) 段預先算好的區塊。只需要「單點修改 + 前綴和」時，用 BIT 最短。

```python
# BIT（索引從 1 開始）
def update(i, delta):
    while i <= n:
        tree[i] += delta
        i += i & -i            # 往上更新負責 i 的區塊
def query(i):                  # 前綴和 nums[1..i]
    s = 0
    while i > 0:
        s += tree[i]
        i -= i & -i
    return s
區間和 [l, r] = query(r) - query(l - 1)
```

- 要區間最值或區間修改時才需要線段樹。
- 例題：[307. Range Sum Query - Mutable](../307.%20Range%20Sum%20Query%20-%20Mutable.cpp)

### 圖

#### 圖的遍歷 (Graph / Grid DFS & BFS)

> **這類題在問什麼**：在網格或圖上找連通的區塊：數有幾塊、最大一塊多大、哪些格子連得到邊界。
>
> **舉例**：網格裡 `1` 是陸地、`0` 是水，上下左右相連的陸地算一座島，總共有幾座？（[200. Number of Islands](../200.%20Number%20of%20Islands.py)）

核心：走過就標記，每個點只處理一次。

```python
def dfs(r, c):
    if 出界 or grid[r][c] != '1': return
    grid[r][c] = '#'                     # 標記已拜訪（或用 visited set）
    for dr, dc in [(1,0), (-1,0), (0,1), (0,-1)]:
        dfs(r + dr, c + dc)

for r in range(R):
    for c in range(C):
        if grid[r][c] == '1':
            islands += 1; dfs(r, c)
```

- 「被包圍、能流到邊界」：反過來從邊界出發 DFS，標記到不了的就是答案。
- 二分圖：DFS / BFS 染色，鄰居同色就不是二分圖。
- 例題：[200. Number of Islands](../200.%20Number%20of%20Islands.py)、[695. Max Area of Island](../695.%20Max%20Area%20of%20Island.py)、[130. Surrounded Regions](../130.%20Surrounded%20Regions.py)、[417. Pacific Atlantic Water Flow](../417.%20Pacific%20Atlantic%20Water%20Flow.py)、[785. Is Graph Bipartite?](../785.%20Is%20Graph%20Bipartite%3F.cpp)

#### BFS 最短路徑 (無權重)

> **這類題在問什麼**：每走一步的代價都一樣，問從起點（或多個起點）到終點最少要幾步。
>
> **舉例**：網格裡爛橘子每分鐘讓上下左右的新鮮橘子變爛，幾分鐘後全部爛掉？（[994. Rotting Oranges](../994.%20Rotting%20Oranges.py)）

核心：BFS 一層一層往外擴，第一次碰到終點時的層數就是最短距離。

```python
q = deque(所有起點)               # 多源：全部起點一起放進去
visited = set(所有起點)
steps = 0
while q:
    for _ in range(len(q)):
        node = q.popleft()
        if node == target: return steps
        for nxt in neighbors(node):
            if nxt not in visited:
                visited.add(nxt)      # 放進 queue 時就標記，避免重複加入
                q.append(nxt)
    steps += 1
return -1
```

- 例題：[994. Rotting Oranges](../994.%20Rotting%20Oranges.py)、[1091. Shortest Path in Binary Matrix](../1091.%20Shortest%20Path%20in%20Binary%20Matrix.py)、[127. Word Ladder](../127.%20Word%20Ladder.py)

#### 拓撲排序 (Topological Sort)

> **這類題在問什麼**：事情之間有「先做 A 才能做 B」的依賴，問能不能全部完成，或要排出一個合法順序。
>
> **舉例**：2 門課，修 1 之前要先修 0，修 0 之前又要先修 1，能修完嗎？→ 不能，互相依賴形成環。（[207. Course Schedule](../207.%20Course%20Schedule.cpp)）

核心：不斷拿掉「沒有前置條件（入度 0）」的點。

```python
indeg = [0] * n
for a, b in edges:                # b -> a（先修 b 才能修 a）
    adj[b].append(a); indeg[a] += 1
q = deque(i for i in range(n) if indeg[i] == 0)
order = []
while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: q.append(v)
return order if len(order) == n else []   # 少於 n 個 → 有環
```

- 例題：[207. Course Schedule](../207.%20Course%20Schedule.cpp)、[210. Course Schedule II](../210.%20Course%20Schedule%20II.cpp)

#### 並查集 (Union Find)

> **這類題在問什麼**：東西兩兩相連，問「分成幾群」、「這兩個是不是同一群」，或「加這條邊會不會形成環」。
>
> **舉例**：5 座城市，相連的是 `[0,1] [1,2] [3,4]`，直接或間接相連的算同一省，總共有幾省？→ `{0,1,2}` 和 `{3,4}`，答案 2。（[547. Number of Provinces](../547.%20Number%20of%20Provinces.py)）

核心：每個集合選一個代表，`find` 找代表、`union` 把兩個代表接起來。

```python
parent = list(range(n))
def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])   # 路徑壓縮
    return parent[x]
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb: return False         # 本來就連通 → 這條邊造成環
    parent[ra] = rb
    return True
```

- 連通塊數量 = n − 成功 union 的次數。
- 例題：[684. Redundant Connection](../684.%20Redundant%20Connection.cpp)

#### 加權最短路徑 (Dijkstra / Bellman-Ford)

> **這類題在問什麼**：邊有不同的權重（時間、價錢），問從起點到各點的最小總成本，有時還限制最多經過幾條邊。
>
> **舉例**：訊號從節點 2 發出，每條邊有延遲時間，所有節點都收到訊號最少要多久？（[743. Network Delay Time](../743.%20Network%20Delay%20Time.py)）

核心：Dijkstra 每次從 heap 拿「目前最近」的點，確定它的最短距離；Bellman-Ford 把所有邊鬆弛 K 輪。

```python
# Dijkstra（權重不可為負）
dist = {src: 0}
pq = [(0, src)]
while pq:
    d, u = heappop(pq)
    if d > dist[u]: continue          # 舊資料，跳過
    for v, w in adj[u]:
        if d + w < dist.get(v, inf):
            dist[v] = d + w
            heappush(pq, (d + w, v))

# Bellman-Ford（最多 K 次轉機 = 最多 K+1 條邊）
dist = [inf] * n; dist[src] = 0
for _ in range(K + 1):
    tmp = dist[:]                     # 用上一輪的結果，避免同一輪連續走多條邊
    for u, v, w in edges:
        tmp[v] = min(tmp[v], dist[u] + w)
    dist = tmp
```

- 例題：[743. Network Delay Time](../743.%20Network%20Delay%20Time.py)、[787. Cheapest Flights Within K Stops](../787.%20Cheapest%20Flights%20Within%20K%20Stops.py)

#### 最小生成樹 (MST: Prim / Kruskal)

> **這類題在問什麼**：把所有點連通起來，每條連線有成本，問最少的總成本。
>
> **舉例**：平面上幾個點，兩點連線的成本是曼哈頓距離，全部連起來最少要多少？（[1584. Min Cost to Connect All Points](../1584.%20Min%20Cost%20to%20Connect%20All%20Points.py)）

核心：Kruskal 從最便宜的邊開始挑，會成環就跳過；Prim 從一點出發，用最小堆每次把離樹最近的點拉進來。

```python
# Kruskal
edges.sort(key=lambda e: e.w)
total = used = 0
for u, v, w in edges:
    if union(u, v):                   # 不成環才選
        total += w; used += 1
        if used == n - 1: break

# Prim：從任一點出發，每次把「離樹最近、還沒加入」的點拉進來
total, visited = 0, set()
heap = [(0, start)]                   # (把這個點接進樹的成本, 點)
while len(visited) < n:
    w, u = heapq.heappop(heap)
    if u in visited: continue         # 舊資料：這個點已經用更便宜的邊接進來了
    visited.add(u); total += w
    for v, wv in adj[u]:
        if v not in visited:
            heapq.heappush(heap, (wv, v))
```

- 稠密圖（任兩點都有邊，例如給一堆座標）用 Prim 比較好。
- 例題：[1584. Min Cost to Connect All Points](../1584.%20Min%20Cost%20to%20Connect%20All%20Points.py)

#### 進階圖論 (Euler Path / Tarjan)

> **這類題在問什麼**：Euler Path：每條邊剛好走一次的路線（例如用完所有機票）。Tarjan：找出「拿掉就會讓圖斷開」的關鍵邊。
>
> **舉例**：機票 `[[MUC,LHR],[JFK,MUC],[SFO,SJC],[LHR,SFO]]`，從 JFK 出發用完所有機票 → JFK → MUC → LHR → SFO → SJC。（經典題：332. Reconstruct Itinerary）

核心：Euler Path 邊走邊刪邊，走到死路才記錄；Tarjan 看子樹能不能繞回祖先。

```python
# Hierholzer：每條邊恰好走一次
def dfs(u):
    while adj[u]:
        v = adj[u].pop()      # 用掉這條邊
        dfs(v)
    path.append(u)            # 後序加入
path.reverse()

# Tarjan 找橋
def dfs(u, parent):
    disc[u] = low[u] = timer; timer += 1
    for v in adj[u]:
        if v == parent: continue
        if v 未拜訪:
            dfs(v, u)
            low[u] = min(low[u], low[v])
            if low[v] > disc[u]: (u, v) 是橋   # v 的子樹繞不回 u 以上
        else:
            low[u] = min(low[u], disc[v])
```

### 搜尋與分治

#### 回溯 (Backtracking)

> **這類題在問什麼**：要列出「所有」組合、排列、子集或切法，或在棋盤上試所有走法。
>
> **舉例**：`[1,2,3]` 的所有子集 → `[] [1] [2] [3] [1,2] [1,3] [2,3] [1,2,3]`。（[78. Subsets](../78.%20Subsets.py)）

核心：做選擇 → 遞迴 → 撤銷選擇，把所有可能走過一遍。

```python
res, path = [], []
def backtrack(start):
    if 達成條件:
        res.append(path[:]); return       # 記得複製
    for i in range(start, n):
        if i > start and nums[i] == nums[i-1]: continue   # 去重（需先排序）
        if 不可能成功: break                                # 剪枝
        path.append(nums[i])
        backtrack(i + 1)                  # 可重複選同一個 → 傳 i
        path.pop()
```

| 題型 | 差別 |
|---|---|
| 子集 / 組合 | 用 `start` 避免回頭選，每個節點（子集）或達到長度（組合）就收集 |
| 排列 | 不用 `start`，改用 `used[i]` 記錄哪些已經用過 |
| 元素可重複選 | 遞迴傳 `i` 而不是 `i + 1` |
| 輸入有重複值 | 先排序，同一層跳過相同的值 |

- 例題：[78. Subsets](../78.%20Subsets.py)、[46. Permutations](../46.%20Permutations.py)、[39. Combination Sum](../39.%20Combination%20Sum.py)、[40. Combination Sum II](../40.%20Combination%20Sum%20II.py)、[90. Subsets II](../90.%20Subsets%20II.py)、[79. Word Search](../79.%20Word%20Search.py)

#### 分治 (Divide and Conquer)

> **這類題在問什麼**：問題可以切成互不重疊的子問題（左半、右半、根的兩邊），各自解完再合併。
>
> **舉例**：有序陣列 `[-10,-3,0,5,9]` 轉成高度平衡的 BST → 取中間的 0 當根，左右兩半各自遞迴。（[108. Convert Sorted Array to Binary Search Tree](../108.%20Convert%20Sorted%20Array%20to%20Binary%20Search%20Tree.cpp)）

核心：切開 → 各自解 → 合併。

```python
def solve(lo, hi):
    if lo > hi: return 基本值
    mid = 選切點                 # 中點、根節點位置、運算子位置
    left = solve(lo, mid - 1)
    right = solve(mid + 1, hi)
    return 合併(left, right, mid)
```

- 用前序 + 中序建樹：前序第一個是根，用 hash 查根在中序的位置，左右分開遞迴。
- 例題：[105. Construct Binary Tree from Preorder and Inorder Traversal](../105.%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.cpp)、[108. Convert Sorted Array to Binary Search Tree](../108.%20Convert%20Sorted%20Array%20to%20Binary%20Search%20Tree.cpp)、[241. Different Ways to Add Parentheses](../241.%20Different%20Ways%20to%20Add%20Parentheses.cpp)

### 貪心、數學與位元

#### 貪心 (Greedy)

> **這類題在問什麼**：每一步都有明確的「當下最好」的選擇，而且不需要回頭修改，例如跳躍、加油站、分割區段。
>
> **舉例**：`[2,3,1,1,4]`，每格的數字是最多能往前跳幾步，能從第一格跳到最後一格嗎？→ 可以。（[55. Jump Game](../55.%20Jump%20Game.py)）

核心：每一步選當下最好的，並且能說明「換成其他選擇不會更好」。

```python
# 跳躍遊戲：維護目前能到達的最遠位置
far = 0
for i in range(n):
    if i > far: return False      # 走不到 i
    far = max(far, i + nums[i])
return True

# 最少跳幾次：BFS 的概念，[目前這一跳的範圍] 走完才 +1
jumps = end = far = 0
for i in range(n - 1):
    far = max(far, i + nums[i])
    if i == end:
        jumps += 1; end = far
```

- 想不出貪心策略時，先考慮 DP；能證明「局部最佳 = 全域最佳」才用貪心。
- 例題：[55. Jump Game](../55.%20Jump%20Game.py)、[45. Jump Game II](../45.%20Jump%20Game%20II.py)、[134. Gas Station](../134.%20Gas%20Station.py)、[763. Partition Labels](../763.%20Partition%20Labels.cpp)、[621. Task Scheduler](../621.%20Task%20Scheduler.py)

#### 數學 (Math & Number Theory)

> **這類題在問什麼**：題目考的是數學性質：質數、最大公因數、進位、階乘、斜率。
>
> **舉例**：小於 10 的質數有幾個？→ 2、3、5、7，答案 4。（[204. Count Primes](../204.%20Count%20Primes.cpp)）

```python
gcd(a, b) = a if b == 0 else gcd(b, a % b)

# 埃氏篩：找 < n 的所有質數
is_prime = [True] * n
for i in range(2, int(n ** 0.5) + 1):
    if is_prime[i]:
        for j in range(i * i, n, i): is_prime[j] = False

# 快速冪 x^n
res = 1
while n:
    if n & 1: res *= x
    x *= x
    n >>= 1
```

- 斜率當 hash key 時，用約分後的 `(dy/g, dx/g)` 避免浮點誤差。
- 例題：[204. Count Primes](../204.%20Count%20Primes.cpp)、[149. Max Points on a Line](../149.%20Max%20Points%20on%20a%20Line.cpp)、[172. Factorial Trailing Zeroes](../172.%20Factorial%20Trailing%20Zeroes.cpp)

#### 位元運算 (Bit Manipulation)

> **這類題在問什麼**：要用二進位的性質解題：數 1 的個數、找只出現一次的數、用 XOR 抵銷。
>
> **舉例**：`[4,1,2,1,2]` 裡只出現一次的數？→ 全部 XOR 起來，成對的抵銷，剩下 4。（[136. Single Number](../136.%20Single%20Number.cpp)）

```
x ^ x = 0, x ^ 0 = x       → 全部 XOR 起來，成對的會抵銷
n & (n - 1)                → 去掉最低位的 1（數 1 的個數、判斷 2 的冪）
n & -n                     → 只留最低位的 1（分組、BIT）
(n >> i) & 1               → 第 i 位
mask 枚舉子集：for mask in range(1 << n)
```

- 例題：[136. Single Number](../136.%20Single%20Number.cpp)、[260. Single Number III](../260.%20Single%20Number%20III.cpp)、[338. Counting Bits](../338.%20Counting%20Bits.cpp)、[461. Hamming Distance](../461.%20Hamming%20Distance.cpp)

#### 博弈 (Game Theory)

> **這類題在問什麼**：兩個玩家輪流行動、都用最佳策略，問先手會不會贏，或最多能贏多少。
>
> **舉例**：`[1,5,2]` 兩人輪流從頭或尾拿一個數，先手能贏嗎？→ 不能，先手最多 1+2=3，後手拿 5。（經典題：486. Predict the Winner）

核心：`dp` 記「目前輪到的人」能領先對手多少，對手的領先就是自己的落後。

```python
# 兩端取數：dp[i][j] = 在 nums[i..j] 中，先手比後手多拿多少
dp[i][i] = nums[i]
dp[i][j] = max(nums[i] - dp[i+1][j], nums[j] - dp[i][j-1])
先手贏 ⇔ dp[0][n-1] >= 0
```

- 屬於區間 DP 的一種，詳見下方「DP 詳解 › 區間 DP」。

#### 矩陣與模擬 (Matrix & Simulation)

> **這類題在問什麼**：照題目規則操作二維陣列：螺旋走訪、旋轉、變形，或把二維當成一維來二分搜尋。
>
> **舉例**：把 2×2 的 `[[1,2],[3,4]]` 重塑成 1×4 → `[[1,2,3,4]]`。（[566. Reshape the Matrix](../566.%20Reshape%20the%20Matrix.cpp)）

```python
# 方向陣列：右、下、左、上（螺旋走訪時撞牆就換下一個方向）
dirs = [(0,1), (1,0), (0,-1), (-1,0)]

# 順時針旋轉 90° = 轉置 + 每列反轉
for i in range(n):
    for j in range(i + 1, n): m[i][j], m[j][i] = m[j][i], m[i][j]
for row in m: row.reverse()

# 二維 ↔ 一維索引：idx = r * C + c，r, c = divmod(idx, C)
```

- 例題：[74. Search a 2D Matrix](../74.%20Search%20a%202D%20Matrix.py)、[566. Reshape the Matrix](../566.%20Reshape%20the%20Matrix.cpp)、[766. Toeplitz Matrix](../766.%20Toeplitz%20Matrix.cpp)

---

## DP 詳解：種類與選擇

### DP 五步驟

不管哪一種 DP，都照這五步寫：

1. **定義狀態**：`dp[...]` 代表什麼？用一句中文講清楚（例如「以 i 結尾的最長遞增子序列長度」）。
2. **轉移式**：最後一步有哪些選擇？`dp[i]` 由哪些更小的狀態組成？
3. **初始值**：最小的子問題答案是什麼？不可能的狀態設成 `inf` / `-inf` / `0`。
4. **計算順序**：確保算 `dp[i]` 時，它依賴的狀態都已經算好。
5. **答案位置**：是 `dp[n]`、`dp[n-1]`，還是 `max(dp)`？

想不出表格時，先寫**遞迴 + 記憶化**（top-down），再改成表格（bottom-up）：

```python
@cache
def f(狀態):
    if 基本情況: return 基本值
    return best(f(下一個狀態) + 代價 for 每個選擇)
```

### 先判斷是哪一種 DP

| 題目長什麼樣子 | 用哪種 DP |
|---|---|
| 一個序列，答案由「前面的位置」推出 | **線性 DP** |
| ↳ 只看前 1~2 格（爬樓梯、打家劫舍） | A. 前幾格型 |
| ↳ 要看前面所有 j < i（LIS、Word Break） | B. 枚舉前一個位置型 |
| ↳ 問「連續子陣列」的最大和 / 最大乘積 | C. 以 i 結尾型 |
| 二維網格，只能往右 / 往下走 | **網格 DP** |
| 兩個字串 / 兩個序列互相比較 | **雙序列 DP** |
| 從物品中挑一些，湊到某個總和 / 容量 | **背包 DP** |
| ↳ 每個物品最多用一次 | 0/1 背包 |
| ↳ 每個物品可以用無限次 | 完全背包 |
| ↳ 問「排列數」（順序不同算不同種） | 外圈容量、內圈物品 |
| 每一步處於幾種「身分」之一，身分之間有轉換規則 | **狀態機 DP** |
| 答案取決於「怎麼切 / 合併子區間 [i, j]」 | **區間 DP** |
| 輸入是樹，節點的答案由子樹決定 | **樹形 DP** |
| n ≤ 20，要記住「哪些已經用過」 | **狀態壓縮 DP** |

### 一覽表

| 種類 | 狀態定義 | 轉移（簡寫） | 計算順序 | 複雜度 |
|---|---|---|---|---|
| 線性 A 前幾格 | `dp[i]` = 前 i 個的答案 | `dp[i-1]`、`dp[i-2]` | i 從小到大 | O(n)，可壓成 O(1) 空間 |
| 線性 B 枚舉 j | `dp[i]` = 以 i 結尾 / 前 i 個的答案 | 所有 `dp[j], j < i` | i 外圈、j 內圈 | O(n²) |
| 線性 C 以 i 結尾 | `cur` = 以 i 結尾的最佳子陣列 | `max(x, cur + x)` | 一次掃描 | O(n)，O(1) 空間 |
| 網格 | `dp[i][j]` = 走到 (i, j) 的答案 | 上方、左方 | 列由上到下、行由左到右 | O(mn) |
| 雙序列 | `dp[i][j]` = `s[:i]` 和 `t[:j]` 的答案 | 左上、上、左 | 同網格 | O(mn) |
| 0/1 背包 | `dp[c]` = 容量 c 的答案 | `dp[c - w]` | 物品外圈、容量**倒序** | O(n·C) |
| 完全背包 | `dp[c]` = 容量 c 的答案 | `dp[c - w]` | 物品外圈、容量**正序** | O(n·C) |
| 狀態機 | 每個狀態一個變數 | 依狀態轉換圖 | 一次掃描 | O(n·狀態數) |
| 區間 | `dp[i][j]` = 區間 [i, j] 的答案 | 枚舉切點 k | 區間長度由短到長 | O(n³) 或 O(n²) |
| 樹形 | 每個節點回傳 tuple | 左右子樹的回傳值 | 後序 DFS | O(n) |
| 狀態壓縮 | `dp[mask][i]` | 加入一個新元素 | mask 由小到大 | O(2ⁿ·n²) |

### 1. 線性 DP

> **這類題在問什麼**：資料排成一條線（陣列或字串），`dp[i]` 代表「處理到第 i 個」的答案，由前面的格子推出來。
>
> **舉例**：依照 `dp[i]` 要看前面哪些格子，分成下面 A、B、C 三種。

#### A. 前幾格型

> **這類題在問什麼**：每一步只有固定幾種選擇（走 1 階或 2 階、偷或不偷），所以只看前一、兩格。
>
> **舉例**：每次爬 1 或 2 階，爬到第 4 階有幾種走法？→ 5 種。（[70. Climbing Stairs](../70.%20Climbing%20Stairs.cpp)）

`dp[i]` 只依賴 `dp[i-1]`、`dp[i-2]` 這些固定的前幾格。

```python
dp[0], dp[1] = 基本值
for i in range(2, n + 1):
    dp[i] = f(dp[i-1], dp[i-2])

# 爬樓梯：dp[i] = dp[i-1] + dp[i-2]
# 打家劫舍：dp[i] = max(dp[i-1],              # 不偷 i
#                       dp[i-2] + nums[i])     # 偷 i
# 解碼：dp[i] = (一位數合法 ? dp[i-1] : 0) + (兩位數合法 ? dp[i-2] : 0)
```

- 只用到前兩格 → 用兩個變數取代陣列，空間 O(1)。
- 環狀（頭尾相鄰）：拆成「不含頭」和「不含尾」兩次線性 DP 取較大。
- 例題：[70. Climbing Stairs](../70.%20Climbing%20Stairs.cpp)、[198. House Robber](../198.%20House%20Robber.cpp)、[213. House Robber II](../213.%20House%20Robber%20II.cpp)、[91. Decode Ways](../91.%20Decode%20Ways.cpp)

#### B. 枚舉前一個位置型

> **這類題在問什麼**：每個位置可以接在「前面任何一個」位置後面，要找最長的鏈、能不能切開。
>
> **舉例**：`[10,9,2,5,3,7,101,18]` 的最長遞增子序列長度？→ `[2,3,7,101]`，答案 4。（[300. Longest Increasing Subsequence](../300.%20Longest%20Increasing%20Subsequence.cpp)）

`dp[i]` 要看「前面任何一個 j」能不能接過來。

```python
for i in range(n):
    for j in range(i):
        if j 可以接到 i:
            dp[i] = best(dp[i], dp[j] + 代價)

# LIS：dp[i] = 以 nums[i] 結尾的最長遞增子序列
#      if nums[j] < nums[i]: dp[i] = max(dp[i], dp[j] + 1)；答案 = max(dp)
# Word Break：dp[i] = s[:i] 能否被切開
#      dp[i] = any(dp[j] and s[j:i] in words)
# Perfect Squares：j 改成枚舉平方數 → dp[i] = min(dp[i - k*k] + 1)
```

- LIS 可以優化成 O(n log n)：`tails[k]` = 長度 k+1 的遞增子序列最小結尾，每個數用 `bisect_left` 取代或接上。
- 例題：[300. Longest Increasing Subsequence](../300.%20Longest%20Increasing%20Subsequence.cpp)、[139. Word Break](../139.%20Word%20Break.cpp)、[279. Perfect Squares](../279.%20Perfect%20Squares.cpp)、[646. Maximum Length of Pair Chain](../646.%20Maximum%20Length%20of%20Pair%20Chain.cpp)

#### C. 以 i 結尾型（連續子陣列）

> **這類題在問什麼**：要找「連續」子陣列的最大和、最大乘積，或數符合條件的連續段。
>
> **舉例**：`[-2,1,-3,4,-1,2,1,-5,4]` 的最大連續子陣列和？→ `[4,-1,2,1]`，答案 6。（[53. Maximum Subarray](../53.%20Maximum%20Subarray.cpp)）

題目要「連續」時，定義成「**必須以 i 結尾**」，答案取全部 i 的最佳值。

```python
# 最大子陣列和（Kadane）
cur = best = nums[0]
for x in nums[1:]:
    cur = max(x, cur + x)        # 接在前面 or 從自己重新開始
    best = max(best, cur)

# 最大子陣列乘積：負數會讓最大變最小，所以最大、最小都要記
mx = mn = best = nums[0]
for x in nums[1:]:
    mx, mn = max(x, mx * x, mn * x), min(x, mx * x, mn * x)
    best = max(best, mx)
```

- 例題：[53. Maximum Subarray](../53.%20Maximum%20Subarray.cpp)、[152. Maximum Product Subarray](../152.%20Maximum%20Product%20Subarray.py)、[413. Arithmetic Slices](../413.%20Arithmetic%20Slices.cpp)

### 2. 網格 DP

> **這類題在問什麼**：在網格上只能往右或往下走，問有幾條路，或最小路徑和。
>
> **舉例**：`[[1,3,1],[1,5,1],[4,2,1]]` 從左上走到右下，最小路徑和？→ 1→3→1→1→1，答案 7。（[64. Minimum Path Sum](../64.%20Minimum%20Path%20Sum.cpp)）

只能往右或往下走，所以 `(i, j)` 只會從上面或左邊來。

```python
dp[0][0] = grid[0][0]
第一列、第一行只有一個方向可以來，先填好
for i in range(1, m):
    for j in range(1, n):
        dp[i][j] = dp[i-1][j] + dp[i][j-1]                        # 路徑數
        # 或 dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + grid[i][j]  # 最小路徑和
```

- 空間壓縮：只保留一列 `dp[j]`，`dp[j] = dp[j] (上) + dp[j-1] (左)`。
- 例題：[62. Unique Paths](../62.%20Unique%20Paths.cpp)、[64. Minimum Path Sum](../64.%20Minimum%20Path%20Sum.cpp)

### 3. 雙序列 DP

> **這類題在問什麼**：拿兩個字串（或陣列）互相比較：最長公共子序列、編輯距離、萬用字元匹配。
>
> **舉例**：`"abcde"` 和 `"ace"` 的最長公共子序列長度？→ `"ace"`，答案 3。（[1143. Longest Common Subsequence](../1143.%20Longest%20Common%20Subsequence.cpp)）

兩個字串互相比較，`dp[i][j]` 看兩邊的最後一個字元 `s[i-1]`、`t[j-1]`。

```python
dp = [[0] * (n + 1) for _ in range(m + 1)]   # 多一格代表空字串
初始化 dp[0][j]、dp[i][0]                    # 其中一邊是空字串時的答案
for i in range(1, m + 1):
    for j in range(1, n + 1):
        if s[i-1] == t[j-1]:
            dp[i][j] = dp[i-1][j-1] + ...    # 最後一個字元配對成功
        else:
            dp[i][j] = 從 dp[i-1][j]（丟掉 s 的）、dp[i][j-1]（丟掉 t 的）、
                          dp[i-1][j-1]（兩個都處理掉）挑一個
```

| 題目 | 相等時 | 不相等時 | 初始值 |
|---|---|---|---|
| LCS 最長公共子序列 | `dp[i-1][j-1] + 1` | `max(dp[i-1][j], dp[i][j-1])` | 全 0 |
| 編輯距離 | `dp[i-1][j-1]` | `1 + min(刪 dp[i-1][j], 插 dp[i][j-1], 換 dp[i-1][j-1])` | `dp[i][0] = i`, `dp[0][j] = j` |
| 兩字串刪除成相同 | `dp[i-1][j-1]` | `1 + min(dp[i-1][j], dp[i][j-1])` | 同編輯距離 |

- 正規表達式 / 萬用字元匹配也是這個框架，只是 `*` 要多考慮「匹配 0 次」和「匹配多次」。
- 例題：[1143. Longest Common Subsequence](../1143.%20Longest%20Common%20Subsequence.cpp)、[72. Edit Distance](../72.%20Edit%20Distance.cpp)、[583. Delete Operation for Two Strings](../583.%20Delete%20Operation%20for%20Two%20Strings.cpp)、[10. Regular Expression Matching](../10.%20Regular%20Expression%20Matching.cpp)

### 4. 背包 DP

> **這類題在問什麼**：給一堆數字（物品），挑其中一些湊出目標值，問「湊不湊得出來」、「最少要幾個」或「有幾種湊法」。
>
> **舉例**：硬幣 `[1,2,5]`，湊出 11 最少要幾枚？→ 5+5+1，答案 3。（[322. Coin Change](../322.%20Coin%20Change.cpp)）

從物品中挑一些，讓總和「剛好 / 不超過」目標。**dp 的索引是容量（目標值），不是物品**。

```python
# 0/1 背包：每個物品最多用一次 → 容量倒序（避免同一個物品被用兩次）
for w in items:
    for c in range(target, w - 1, -1):
        dp[c] = 合併(dp[c], dp[c - w])

# 完全背包：每個物品可以用無限次 → 容量正序（允許重複使用）
for w in items:
    for c in range(w, target + 1):
        dp[c] = 合併(dp[c], dp[c - w])

# 求排列數（順序不同算不同種）→ 外圈容量、內圈物品
for c in range(1, target + 1):
    for w in items:
        if c >= w: dp[c] += dp[c - w]
```

依「題目問什麼」決定初始值和合併方式：

| 問題 | 初始值 | 合併 |
|---|---|---|
| 能不能湊到 | `dp[0] = True`，其餘 `False` | `dp[c] or dp[c-w]` |
| 有幾種方法 | `dp[0] = 1`，其餘 `0` | `dp[c] + dp[c-w]` |
| 最少用幾個 | `dp[0] = 0`，其餘 `inf` | `min(dp[c], dp[c-w] + 1)` |
| 最大價值 | 全 `0` | `max(dp[c], dp[c-w] + value)` |

**迴圈內外層怎麼排？** 關鍵在於「物品的取用順序會不會被固定」：

- **物品在外層**：一次只處理一個物品，處理完就不再回頭 → 取用順序固定，`1+2` 和 `2+1` 只算一次 → 得到**組合**。
- **容量在外層**：每個容量都重新試過所有物品，等於在問「最後一個拿的是誰」→ `1+2` 和 `2+1` 分開算 → 得到**排列**。

判斷時依序問三個問題（以下是一維 dp 的規則）：

| 依序問 | 情況 | 一維寫法 | 例題 |
|---|---|---|---|
| ① 每個物品只能用一次？ | 是 → 0/1 背包 | 物品在外、容量**倒序** | [416](../416.%20Partition%20Equal%20Subset%20Sum.cpp)、[494](../494.%20Target%20Sum.cpp) |
| ② 可以重複用，順序不同算不同答案？ | 算不同（排列），或題目本身在意順序 | **容量在外**、物品在內，容量正序 | [377](../377.%20Combination%20Sum%20IV.cpp)、[70 爬樓梯](../70.%20Climbing%20Stairs.cpp)、[139 拼字串](../139.%20Word%20Break.cpp) |
| | 算相同（組合） | **物品在外**、容量在內，容量正序 | [518](../518.%20Coin%20Change%202.cpp) |
| ③ 可以重複用，只求最少 / 最多 / 能不能湊出，且和順序無關？ | 兩種放法都對 | 習慣用物品在外 | [322](../322.%20Coin%20Change.cpp) |

- **為什麼 0/1 背包一定要物品在外？** 一維陣列沒有記錄用過哪些物品，只能靠「一次處理一個物品」加上「倒序讀到舊值」，來保證不重複拿。
- **為什麼求最值時內外層都可以？** 同一組物品被重複看幾次，不會改變最大值、最小值或能不能湊出；只有「累加方法數」時才會重複計算。
- **二維 dp 不受這個限制**：物品已經記在其中一維，只要依賴的格子先算好，內外層可以互換（可以對照動畫的「二維 dp[i][c]」選項）。

> **一句話記法**：只能用一次 → 物品在外、容量倒序；可以重複用 → 容量正序，算**組合**物品在外、算**排列**容量在外，**求最值**都可以。

- 很多題要先**轉換**成背包：切成兩個等和子集 → 湊出 `sum/2`；加正負號湊 target → 湊出 `(sum + target) / 2`。
- 容量有兩個維度（例如 0 的個數和 1 的個數）→ `dp[i][j]`，兩個維度都倒序。
- 例題：[416. Partition Equal Subset Sum](../416.%20Partition%20Equal%20Subset%20Sum.cpp)、[494. Target Sum](../494.%20Target%20Sum.cpp)、[474. Ones and Zeroes](../474.%20Ones%20and%20Zeroes.cpp)（0/1）；[322. Coin Change](../322.%20Coin%20Change.cpp)、[518. Coin Change 2](../518.%20Coin%20Change%202.cpp)（完全）；[377. Combination Sum IV](../377.%20Combination%20Sum%20IV.cpp)（排列數）

### 5. 狀態機 DP

> **這類題在問什麼**：每天處於幾種狀態之一（持有股票、沒持有、冷凍期），而狀態之間的轉換有規則。
>
> **舉例**：股價 `[1,2,3,0,2]`，可以買賣多次，但賣出隔天不能買，最大利潤？→ 買 1 賣 2、買 0 賣 2，答案 3。（[309. Best Time to Buy and Sell Stock with Cooldown](../309.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.py)）

每天處於幾種狀態之一，先畫出狀態轉換圖，每個狀態一個變數。

```
         買入 (-price)
  不持有 ──────────────→ 持有
    ↑  ←──────────────    │
    │     賣出 (+price)    │
    └── 什麼都不做 ──┘ └── 什麼都不做
```

```python
# 不限次數買賣
hold, free = -inf, 0
for p in prices:
    hold, free = (max(hold, free - p),   # 繼續持有 / 今天買
                  max(free, hold + p))   # 繼續空手 / 今天賣
return free

# 含冷凍期：多一個 cooldown 狀態（賣出隔天不能買）
hold, sold, rest = -inf, -inf, 0
for p in prices:
    hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
return max(sold, rest)

# 最多 K 次交易：hold[k]、free[k] 各一組
for p in prices:
    for k in range(1, K + 1):
        hold[k] = max(hold[k], free[k-1] - p)
        free[k] = max(free[k], hold[k] + p)
```

**狀態要怎麼設？** 只問一個問題：

> 要決定**明天能做什麼、做了得到什麼**，需要知道今天結束時的哪些資訊？這些資訊就是狀態，用不到的不要放。

股票題依題目限制一條一條加：

| 題目限制 | 影響明天的什麼 | 狀態怎麼變 | 例題 |
|---|---|---|---|
| 基本 | 有股票才能賣、沒股票才能買 | `hold`、`free` 兩個狀態 | [122](../122.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.cpp) |
| 交易次數有上限 | 還能不能再買 | 多一個維度：`hold[k]`、`free[k]` | [121](../121.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.cpp)（k = 1）、[123](../123.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.cpp)、[188](../188.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.cpp) |
| 冷凍期 | 剛賣出的隔天不能買 | 把 `free` 拆成 `sold`（剛賣）和 `rest`（可以買） | [309](../309.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.cpp) |
| 手續費 | 不影響能做什麼，只影響金額 | **不用新狀態**，轉移時扣 fee | [714](../714.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.cpp) |

- **用「狀態」命名，不要用「動作」命名**：`hold[k]` 是「第 k 次交易已買入、持有中」，也包含很久以前買、今天沒動的情況；若命名成 `buy[k]`，容易誤會成「今天買」。不限次數時不需要 k，就退化成兩個純量。
- **畫完狀態圖檢查兩件事**：每個箭頭在題目裡都合法嗎（例如 `sold` 不能直接到 `hold`）？題目允許的行為都有箭頭嗎（每個狀態都要能「什麼都不做」）？
- 狀態圖畫對了，**指向某個狀態的每個箭頭，就是它轉移式 `max(...)` 裡的一項**。

- 同一天的新舊值會互相影響時，用 tuple 一次賦值或先存 `prev_*`。
- 例題：[121. Best Time to Buy and Sell Stock](../121.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.cpp)、[122. Best Time to Buy and Sell Stock II](../122.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.cpp)、[123. Best Time to Buy and Sell Stock III](../123.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.cpp)、[188. Best Time to Buy and Sell Stock IV](../188.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.cpp)、[309. Best Time to Buy and Sell Stock with Cooldown](../309.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.cpp)、[714. Best Time to Buy and Sell Stock with Transaction Fee](../714.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.cpp)

### 6. 區間 DP

> **這類題在問什麼**：答案取決於一段區間 `[i, j]` 怎麼切或怎麼往內縮，例如回文、戳氣球、加括號。
>
> **舉例**：`"babad"` 裡最長的回文子字串？→ 由 `s[i] == s[j]` 且 `[i+1, j-1]` 是回文推出 `"bab"`。（[5. Longest Palindromic Substring](../5.%20Longest%20Palindromic%20Substring.py)）

答案取決於區間 `[i, j]` 怎麼切。**大區間依賴小區間**，所以從短的區間算到長的。

```python
# 枚舉切點型（戳氣球、合併石頭、加括號）
for length in range(2, n + 1):
    for i in range(n - length + 1):
        j = i + length - 1
        for k in range(i, j):
            dp[i][j] = best(dp[i][j], dp[i][k] + dp[k+1][j] + cost(i, k, j))

# 兩端收縮型（回文）：i 由大到小、j 由小到大，保證 dp[i+1][j-1] 先算好
for i in range(n - 1, -1, -1):
    dp[i][i] = 1
    for j in range(i + 1, n):
        if s[i] == s[j]: dp[i][j] = dp[i+1][j-1] + 2                # 最長回文子序列
        else:            dp[i][j] = max(dp[i+1][j], dp[i][j-1])
```

- 回文子字串（連續）：`isPal[i][j] = s[i] == s[j] and (j - i < 2 or isPal[i+1][j-1])`。
- 博弈題（兩端取數）也是兩端收縮型。
- 例題：[241. Different Ways to Add Parentheses](../241.%20Different%20Ways%20to%20Add%20Parentheses.cpp)、[647. Palindromic Substrings](../647.%20Palindromic%20Substrings.cpp)、[5. Longest Palindromic Substring](../5.%20Longest%20Palindromic%20Substring.py)

### 7. 樹形 DP

> **這類題在問什麼**：在樹上做選擇（偷或不偷、選或不選），每個節點的最佳解要看子節點的各種狀態。
>
> **舉例**：小偷不能同時偷父子兩個相連的房子，樹 `[3,2,3,null,3,null,1]` 最多偷多少？→ 3+3+1，答案 7。（[337. House Robber III](../337.%20House%20Robber%20III.cpp)）

在樹上做 DP，每個節點回傳「多個狀態」，父節點用子節點的狀態算自己的。

```python
def dfs(node):
    if not node: return (0, 0)
    L = dfs(node.left)
    R = dfs(node.right)
    rob     = node.val + L[1] + R[1]       # 偷 node → 子節點都不能偷
    not_rob = max(L) + max(R)              # 不偷 node → 子節點自由選
    return (rob, not_rob)
return max(dfs(root))
```

- 「路徑」類（最大路徑和、直徑）：回傳「往下的一條鏈」，在節點上把左右兩條鏈接起來更新全域答案。
- 一般的樹（不只二元樹）：用鄰接表，DFS 時傳 `parent` 避免走回頭。
- 例題：[337. House Robber III](../337.%20House%20Robber%20III.cpp)、[124. Binary Tree Maximum Path Sum](../124.%20Binary%20Tree%20Maximum%20Path%20Sum.cpp)、[543. Diameter of Binary Tree](../543.%20Diameter%20of%20Binary%20Tree.cpp)、[687. Longest Univalue Path](../687.%20Longest%20Univalue%20Path.cpp)、[2925. Maximum Score After Applying Operations on a Tree](../2925.%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.cpp)

### 8. 狀態壓縮 DP

> **這類題在問什麼**：n 很小（≤ 20），狀態需要記「哪些元素已經用過 / 拜訪過」。
>
> **舉例**：n 個點的圖，從任意點出發把每個點都拜訪過，最短要走幾步？（[847. Shortest Path Visiting All Nodes](../847.%20Shortest%20Path%20Visiting%20All%20Nodes.cpp)）

n ≤ 20 時，用整數 `mask` 的第 i 位表示「元素 i 用過了沒」。

```python
# dp[mask][i] = 已拜訪集合 mask、目前停在 i 的最小成本（TSP 型）
dp = [[inf] * n for _ in range(1 << n)]
for s in 起點: dp[1 << s][s] = 0
for mask in range(1 << n):
    for i in range(n):
        if dp[mask][i] == inf or not (mask >> i) & 1: continue
        for j in range(n):
            if (mask >> j) & 1: continue            # j 已拜訪
            nmask = mask | (1 << j)
            dp[nmask][j] = min(dp[nmask][j], dp[mask][i] + cost[i][j])
答案 = min(dp[(1 << n) - 1][i] for i in range(n))
```

- 邊權都相同時，也可以把 `(node, mask)` 當成 BFS 的狀態，第一次走到 `mask == 全滿` 就是答案。
- 例題：[847. Shortest Path Visiting All Nodes](../847.%20Shortest%20Path%20Visiting%20All%20Nodes.cpp)

### DP 常見陷阱

- **狀態定義不清**：「前 i 個」和「以 i 結尾」的轉移與答案位置完全不同，寫之前先講清楚。
- **索引偏移**：dp 多開一格（`n + 1`）代表空字串 / 空集合時，取字元要用 `s[i-1]`。
- **背包迴圈方向**：0/1 倒序、完全正序；組合數物品在外圈、排列數容量在外圈。
- **初始值**：求最小值初始化 `inf`、求方法數 `dp[0] = 1`、不可能的狀態不能是 0。
- **空間壓縮後的覆蓋**：同一輪需要舊值時，先用暫存變數存起來。

---

## 從資料範圍反推解法

題目給的 n 上限通常暗示了預期的複雜度（以每秒約 10⁸ 次運算估算）：

| n 的範圍 | 可接受的複雜度 | 常見解法 |
|---|---|---|
| n ≤ 10 | O(n!) | 全排列、暴力回溯 |
| n ≤ 20 | O(2ⁿ · n) | 回溯枚舉子集、狀態壓縮 DP |
| n ≤ 500 | O(n³) | 區間 DP、Floyd-Warshall |
| n ≤ 5000 | O(n²) | 線性 DP 枚舉 j、雙序列 DP |
| n ≤ 10⁵ ~ 10⁶ | O(n log n) / O(n) | 排序、Heap、二分搜尋、雙指標、滑動視窗、單調堆疊、前綴和、Hash |
| n ≤ 10⁹ 以上 | O(log n) / O(1) | 二分搜尋答案、數學公式、位元運算 |
