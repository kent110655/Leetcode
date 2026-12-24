# LeetCode 題型分佈與進度總覽

> 此檔由 `review/build_progress.py` 自動產生，請勿手動編輯；要修改分類請改 `review/classification.json` 後重新執行腳本。
> 統計範圍：已分類 **272 題**（共 276 個解答檔，同一題的多個版本只算一題）。
> 一題用到多種技巧時，會同時出現在每個相關題型中，所以各題型題數加總會大於總題數。
> 分類依據：LeetCode 題目內容 ＋ 我在檔案中實際寫的解法（包含註解中的其他解法）。
> 點擊題號可直接開啟該題的解答檔；`-v2` 表示同一題的第二個版本檔案。
> 題數為 0 的題型是面試常見、但目前還沒寫過的類型。
> 各題型該如何判斷，請看 [Study-Notes.md](Study-Notes.md)。

## 題數總覽

| 大類 | 題型 | 題數 |
|---|---|---:|
| 陣列、字串與雜湊 | 陣列與雜湊表 (Array & Hashing) | 41 |
| 陣列、字串與雜湊 | 字串處理 (String) | 29 |
| 陣列、字串與雜湊 | 原地雜湊 / Cyclic Sort | 4 |
| 陣列、字串與雜湊 | 字串匹配 (KMP / Rabin-Karp) | 0 |
| 指標與區間 | 雙指標 (Two Pointers) | 17 |
| 指標與區間 | 快慢指標 (Fast & Slow Pointers) | 7 |
| 指標與區間 | 滑動視窗 (Sliding Window) | 12 |
| 指標與區間 | 前綴和 (Prefix Sum) | 6 |
| 指標與區間 | 區間問題 (Intervals) | 8 |
| 指標與區間 | 掃描線 / 差分陣列 (Sweep Line) | 0 |
| 堆疊、佇列與堆積 | 堆疊 (Stack) | 12 |
| 堆疊、佇列與堆積 | 單調堆疊 / 單調佇列 (Monotonic Stack / Queue) | 9 |
| 堆疊、佇列與堆積 | 堆積 / 優先佇列 (Heap / Priority Queue) | 18 |
| 二分搜尋與排序 | 二分搜尋 (Binary Search) | 21 |
| 二分搜尋與排序 | 排序 / Quick Select / Bucket Sort | 20 |
| 二分搜尋與排序 | 有序集合 (Ordered Set / TreeMap) | 5 |
| 鏈結串列與設計 | 鏈結串列 (Linked List) | 18 |
| 鏈結串列與設計 | 資料結構設計 (Design) | 18 |
| 樹 | 二元樹遍歷 (Tree DFS / BFS) | 25 |
| 樹 | 二元搜尋樹 (BST) | 10 |
| 樹 | 樹形 DP (Tree DP) | 5 |
| 樹 | 前綴樹 (Trie) | 4 |
| 樹 | 線段樹 / 樹狀陣列 (Segment Tree / BIT) | 1 |
| 圖 | 圖的遍歷 (Graph / Grid DFS & BFS) | 16 |
| 圖 | BFS 最短路徑 (無權重) | 5 |
| 圖 | 拓撲排序 (Topological Sort) | 2 |
| 圖 | 並查集 (Union Find) | 1 |
| 圖 | 加權最短路徑 (Dijkstra / Bellman-Ford) | 2 |
| 圖 | 最小生成樹 (MST: Prim / Kruskal) | 1 |
| 圖 | 進階圖論 (Euler Path / Tarjan) | 0 |
| 搜尋與分治 | 回溯 (Backtracking) | 11 |
| 搜尋與分治 | 分治 (Divide and Conquer) | 5 |
| 動態規劃 | 一維 DP (1D DP) | 21 |
| 動態規劃 | 二維 DP (Grid / 雙字串 DP) | 7 |
| 動態規劃 | 背包 DP (Knapsack) | 6 |
| 動態規劃 | 狀態機 DP (State Machine) | 7 |
| 動態規劃 | 區間 DP (Interval DP) | 1 |
| 動態規劃 | 狀態壓縮 (Bitmask DP / BFS) | 1 |
| 貪心、數學與位元 | 貪心 (Greedy) | 31 |
| 貪心、數學與位元 | 數學 (Math & Number Theory) | 27 |
| 貪心、數學與位元 | 位元運算 (Bit Manipulation) | 15 |
| 貪心、數學與位元 | 博弈 (Game Theory) | 0 |
| 貪心、數學與位元 | 矩陣與模擬 (Matrix & Simulation) | 8 |

## 陣列、字串與雜湊

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 陣列與雜湊表 (Array & Hashing) | [1](../1.%20Two%20Sum.cpp) [3](../3.%20Longest%20Substring%20Without%20Repeating%20Characters.py) [13](../13.%20Roman%20to%20Integer.py) [30](../30.%20Substring-with-Concatenation-of-All-Words.cpp) [49](../49.%20Group%20Anagrams.cpp) [76](../76.%20Minimum-Window-Substring.cpp) [105](../105.%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.cpp) [106](../106.%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.cpp) [128](../128.%20Longest%20Consecutive%20Sequence.cpp) [133](../133.%20Clone%20Graph.py) [138](../138.%20Copy%20List%20with%20Random%20Pointer.py) [146](../146.%20LRU%20Cache.py) [149](../149.%20Max%20Points%20on%20a%20Line.cpp) [160](../160.%20Intersection%20of%20Two%20Linked%20Lists.cpp) [169](../169.%20Majority%20Element.cpp) [205](../205.%20Isomorphic%20Strings.cpp) [217](../217.%20Contains%20Duplicate.cpp) [242](../242.%20Valid%20Anagram.cpp) [347](../347.%20Top%20K%20Frequent%20Elements.cpp) [380](../380.%20Insert%20Delete%20GetRandom%20O%281%29.cpp) [381](../381.%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.cpp) [399](../399.%20Evaluate%20Division.py) [409](../409.%20Longest%20Palindrome.cpp) [437](../437.%20Path%20Sum%20III.cpp) [451](../451.%20Sort%20Characters%20By%20Frequency.cpp) [485](../485.%20Max%20Consecutive%20Ones.cpp) [501](../501.%20Find%20Mode%20in%20Binary%20Search%20Tree.cpp) [525](../525.%20Contiguous%20Array.cpp) [532](../532.%20K-diff%20Pairs%20in%20an%20Array.cpp) [560](../560.%20Subarray%20Sum%20Equals%20K.py) [594](../594.%20Longest%20Harmonious%20Subsequence.cpp) [645](../645.%20Set%20Mismatch.cpp) [653](../653.%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.cpp) [697](../697.%20Degree%20of%20an%20Array.cpp) [763](../763.%20Partition%20Labels.cpp) [846](../846.%20Hand%20of%20Straights.py) [930](../930.Binary-Subarrays-With-Sum.cpp) [981](../981.%20Time%20Based%20Key-Value%20Store.py) [4140](../4140.%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.py) [4144](../4144.%20Sum%20of%20Subarray%20Extremum%20Ratios%20I.py) [4145](../4145.%20Count%20Subarrays%20With%20Exactly%20Two%20Equal%20Endpoints.py) | 41 |
| 字串處理 (String) | [5](../5.%20Longest%20Palindromic%20Substring.py) [10](../10.%20Regular%20Expression%20Matching.cpp) [13](../13.%20Roman%20to%20Integer.py) [14](../14.%20Longest%20Common%20Prefix.py) [30](../30.%20Substring-with-Concatenation-of-All-Words.cpp) [49](../49.%20Group%20Anagrams.cpp) [67](../67.%20Add%20Binary.cpp) [71](../71.%20Simplify%20Path.cpp) [72](../72.%20Edit%20Distance.cpp) [76](../76.%20Minimum-Window-Substring.cpp) [91](../91.%20Decode%20Ways.cpp) [97](../97.%20Interleaving%20String.py) [205](../205.%20Isomorphic%20Strings.cpp) [242](../242.%20Valid%20Anagram.cpp) [318](../318.%20Maximum%20Product%20of%20Word%20Lengths.cpp) [345](../345.%20Reverse%20Vowels%20of%20a%20String.cpp) [392](../392.%20Is%20Subsequence.cpp) [409](../409.%20Longest%20Palindrome.cpp) [415](../415.%20Add%20Strings.cpp) [424](../424.%20Longest%20Repeating%20Character%20Replacement.py) [451](../451.%20Sort%20Characters%20By%20Frequency.cpp) [524](../524.%20Longest%20Word%20in%20Dictionary%20through%20Deleting.cpp) [567](../567.%20Permutation%20in%20String.py) [583](../583.%20Delete%20Operation%20for%20Two%20Strings.cpp) [647](../647.%20Palindromic%20Substrings.cpp) [678](../678.%20Valid%20Parenthesis%20String.py) [680](../680.%20Valid%20Palindrome%20II.cpp) [696](../696.%20Count%20Binary%20Substrings.cpp) [1143](../1143.%20Longest%20Common%20Subsequence.cpp) | 29 |
| 原地雜湊 / Cyclic Sort | [268](../268.%20Missing%20Number.cpp) [287](../287.%20Find%20the%20Duplicate%20Number.cpp) [565](../565.%20Array%20Nesting.cpp) [645](../645.%20Set%20Mismatch.cpp) | 4 |
| 字串匹配 (KMP / Rabin-Karp) |  | 0 |

## 指標與區間

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 雙指標 (Two Pointers) | [5](../5.%20Longest%20Palindromic%20Substring.py) [11](../11.%20Container%20With%20Most%20Water.cpp) [15](../15.%203Sum.cpp) [16](../16.%203Sum%20Closest.cpp) [18](../18.%204Sum%28KSum%29.cpp) [75](../75.%20Sort%20Colors.cpp) [88](../88.%20Merge%20Sorted%20Array.cpp) [160](../160.%20Intersection%20of%20Two%20Linked%20Lists.cpp) [283](../283.%20Move%20Zeroes.cpp) [345](../345.%20Reverse%20Vowels%20of%20a%20String.cpp) [392](../392.%20Is%20Subsequence.cpp) [524](../524.%20Longest%20Word%20in%20Dictionary%20through%20Deleting.cpp) [532](../532.%20K-diff%20Pairs%20in%20an%20Array.cpp) [633](../633.%20Sum%20of%20Square%20Numbers.cpp) [647](../647.%20Palindromic%20Substrings.cpp) [680](../680.%20Valid%20Palindrome%20II.cpp) [986](../986.%20Interval%20List%20Intersections.cpp) | 17 |
| 快慢指標 (Fast & Slow Pointers) | [19](../19.%20Remove%20Nth%20Node%20From%20End%20of%20List.cpp) [109](../109.%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.cpp) [141](../141.%20Linked%20List%20Cycle.cpp) [143](../143.%20Reorder%20List.py) [234](../234.%20Palindrome%20Linked%20List.cpp) [287](../287.%20Find%20the%20Duplicate%20Number.cpp) [565](../565.%20Array%20Nesting.cpp) | 7 |
| 滑動視窗 (Sliding Window) | [3](../3.%20Longest%20Substring%20Without%20Repeating%20Characters.py) [30](../30.%20Substring-with-Concatenation-of-All-Words.cpp) [76](../76.%20Minimum-Window-Substring.cpp) [220](../220.Contains-Duplicate-III.cpp) [239](../239.%20Sliding%20Window%20Maximum.cpp) [424](../424.%20Longest%20Repeating%20Character%20Replacement.py) [567](../567.%20Permutation%20in%20String.py) [1004](../1004.%20Max%20Consecutive%20Ones%20III.py) [1696](../1696.%20Jump%20Game%20VI.cpp) [1838](../1838.%20Frequency%20of%20the%20Most%20Frequent%20Element.py) [2762](../2762.%20Continuous%20Subarrays.cpp) [4140](../4140.%20Count%20Pairs%20With%20Equal%20Digit%20Sum%20and%20Index%20Gap.py) | 12 |
| 前綴和 (Prefix Sum) | [238](../238.%20Product%20of%20Array%20Except%20Self.cpp) [303](../303.%20Range%20Sum%20Query%20-%20Immutable.cpp) [437](../437.%20Path%20Sum%20III.cpp) [525](../525.%20Contiguous%20Array.cpp) [560](../560.%20Subarray%20Sum%20Equals%20K.py) [930](../930.Binary-Subarrays-With-Sum.cpp) | 6 |
| 區間問題 (Intervals) | [56](../56.%20Merge%20Intervals.py) [57](../57.%20Insert%20Interval.py) [435](../435.%20Non-overlapping%20Intervals.cpp) [452](../452.%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.cpp) [646](../646.%20Maximum%20Length%20of%20Pair%20Chain.cpp) [715](../715.Range-Module.cpp) [729](../729.%20My%20Calendar.cpp) [986](../986.%20Interval%20List%20Intersections.cpp) | 8 |
| 掃描線 / 差分陣列 (Sweep Line) |  | 0 |

## 堆疊、佇列與堆積

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 堆疊 (Stack) | [20](../20.%20Valid%20Parentheses.cpp) [71](../71.%20Simplify%20Path.cpp) [94](../94.%20Binary%20Tree%20Inorder%20Traversal.cpp) [144](../144.%20Binary%20Tree%20Preorder%20Traversal.cpp) [145](../145.%20Binary%20Tree%20Postorder%20Traversal.cpp) [150](../150.%20Evaluate%20Reverse%20Polish%20Notation.py) [155](../155.%20Min%20Stack.cpp) [225](../225.%20Implement%20Stack%20using%20Queues.cpp) [232](../232.%20Implement%20Queue%20using%20Stacks.cpp) [445](../445.%20Add%20Two%20Numbers%20II.cpp) [853](../853.%20Car%20Fleet.py) [856](../856.%20Score%20of%20Parentheses.cpp) | 12 |
| 單調堆疊 / 單調佇列 (Monotonic Stack / Queue) | [239](../239.%20Sliding%20Window%20Maximum.cpp) [503](../503.%20Next%20Greater%20Element%20II.cpp) [739](../739.%20Daily%20Temperatures.cpp) [1019](../1019.%20Next%20Greater%20Node%20In%20Linked%20List.cpp) [1673](../1673.%20Find%20the%20Most%20Competitive%20Subsequence.cpp) [1696](../1696.%20Jump%20Game%20VI.cpp) [2762](../2762.%20Continuous%20Subarrays.cpp) [2940](../2940.Find-Building-Where-Alice-and-Bob-Can-Meet.cpp) [3676](../3676.%20Count%20Bowl%20Subarrays.cpp) | 9 |
| 堆積 / 優先佇列 (Heap / Priority Queue) | [215](../215.%20Kth%20Largest%20Element%20in%20an%20Array.cpp) [215-v2](../215.%20Kth%20Largest%20Element%20in%20an%20Array.py) [215-v3](../215.%20Kth%20Largest%20Element%20in%20an%20Array%20ver2.cpp) [239](../239.%20Sliding%20Window%20Maximum.cpp) [295](../295.Find-Median-from-Data-Stream.cpp) [355](../355.%20Design%20Twitter.py) [378](../378.%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.cpp) [621](../621.%20Task%20Scheduler.py) [703](../703.%20Kth%20Largest%20Element%20in%20a%20Stream.py) [743](../743.%20Network%20Delay%20Time.py) [767](../767.%20Reorganize%20String.cpp) [846](../846.%20Hand%20of%20Straights.py) [973](../973.%20K%20Closest%20Points%20to%20Origin.py) [1046](../1046.%20Last%20Stone%20Weight.py) [1584](../1584.%20Min%20Cost%20to%20Connect%20All%20Points.py) [1705](../1705.%20Maximum%20Number%20of%20Eaten%20Apples.cpp) [1792](../1792.%20Maximum%20Average%20Pass%20Ratio.cpp) [1801](../1801.%20Number%20of%20Orders%20in%20the%20Backlog.cpp) [1834](../1834.%20Single-Threaded%20CPU.cpp) [3645](../3645.%20Maximum%20Total%20from%20Optimal%20Activation%20Order.cpp) | 18 |

## 二分搜尋與排序

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 二分搜尋 (Binary Search) | [4](../4.%20Median%20of%20Two%20Sorted%20Arrays.cpp) [33](../33.%20Search%20in%20Rotated%20Sorted%20Array.cpp) [34](../34.%20Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.cpp) [69](../69.%20Sqrt%28x%29.cpp) [74](../74.%20Search%20a%202D%20Matrix.py) [81](../81.%20Search%20in%20Rotated%20Sorted%20Array%20II.cpp) [153](../153.%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.cpp) [154](../154.%20Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.cpp) [215](../215.%20Kth%20Largest%20Element%20in%20an%20Array.cpp) [215-v2](../215.%20Kth%20Largest%20Element%20in%20an%20Array.py) [215-v3](../215.%20Kth%20Largest%20Element%20in%20an%20Array%20ver2.cpp) [240](../240.%20Search%20a%202D%20Matrix%20II.cpp) [278](../278.%20First%20Bad%20Version.cpp) [287](../287.%20Find%20the%20Duplicate%20Number.cpp) [300](../300.%20Longest%20Increasing%20Subsequence.cpp) [367](../367.%20Valid%20Perfect%20Square.cpp) [378](../378.%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.cpp) [540](../540.%20Single%20Element%20in%20a%20Sorted%20Array.cpp) [744](../744.%20Find%20Smallest%20Letter%20Greater%20Than%20Target.cpp) [875](../875.%20Koko%20Eating%20Bananas.py) [981](../981.%20Time%20Based%20Key-Value%20Store.py) [1011](../1011.%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.cpp) [2940](../2940.Find-Building-Where-Alice-and-Bob-Can-Meet.cpp) | 21 |
| 排序 / Quick Select / Bucket Sort | [15](../15.%203Sum.cpp) [16](../16.%203Sum%20Closest.cpp) [18](../18.%204Sum%28KSum%29.cpp) [75](../75.%20Sort%20Colors.cpp) [169](../169.%20Majority%20Element.cpp) [215](../215.%20Kth%20Largest%20Element%20in%20an%20Array.cpp) [215-v2](../215.%20Kth%20Largest%20Element%20in%20an%20Array.py) [215-v3](../215.%20Kth%20Largest%20Element%20in%20an%20Array%20ver2.cpp) [347](../347.%20Top%20K%20Frequent%20Elements.cpp) [406](../406.%20Queue%20Reconstruction%20by%20Height.cpp) [451](../451.%20Sort%20Characters%20By%20Frequency.cpp) [455](../455.%20Assign%20Cookies.cpp) [462](../462.%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.cpp) [524](../524.%20Longest%20Word%20in%20Dictionary%20through%20Deleting.cpp) [532](../532.%20K-diff%20Pairs%20in%20an%20Array.cpp) [628](../628.%20Maximum%20Product%20of%20Three%20Numbers.cpp) [645](../645.%20Set%20Mismatch.cpp) [853](../853.%20Car%20Fleet.py) [1834](../1834.%20Single-Threaded%20CPU.cpp) [1838](../1838.%20Frequency%20of%20the%20Most%20Frequent%20Element.py) [2940](../2940.Find-Building-Where-Alice-and-Bob-Can-Meet.cpp) [3645](../3645.%20Maximum%20Total%20from%20Optimal%20Activation%20Order.cpp) | 20 |
| 有序集合 (Ordered Set / TreeMap) | [220](../220.Contains-Duplicate-III.cpp) [295](../295.Find-Median-from-Data-Stream.cpp) [715](../715.Range-Module.cpp) [729](../729.%20My%20Calendar.cpp) [2940](../2940.Find-Building-Where-Alice-and-Bob-Can-Meet.cpp) | 5 |

## 鏈結串列與設計

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 鏈結串列 (Linked List) | [2](../2.%20Add%20Two%20Numbers.py) [19](../19.%20Remove%20Nth%20Node%20From%20End%20of%20List.cpp) [21](../21.%20Merge%20Two%20Sorted%20Lists.cpp) [24](../24.%20Swap%20Nodes%20in%20Pairs.cpp) [83](../83.%20Remove%20Duplicates%20from%20Sorted%20List.cpp) [109](../109.%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.cpp) [138](../138.%20Copy%20List%20with%20Random%20Pointer.py) [141](../141.%20Linked%20List%20Cycle.cpp) [143](../143.%20Reorder%20List.py) [146](../146.%20LRU%20Cache.py) [160](../160.%20Intersection%20of%20Two%20Linked%20Lists.cpp) [206](../206.%20Reverse%20Linked%20List.cpp) [234](../234.%20Palindrome%20Linked%20List.cpp) [328](../328.%20Odd%20Even%20Linked%20List.cpp) [445](../445.%20Add%20Two%20Numbers%20II.cpp) [725](../725.%20Split%20Linked%20List%20in%20Parts.cpp) [1019](../1019.%20Next%20Greater%20Node%20In%20Linked%20List.cpp) [2296](../2296.%20Design%20a%20Text%20Editor.cpp) | 18 |
| 資料結構設計 (Design) | [146](../146.%20LRU%20Cache.py) [155](../155.%20Min%20Stack.cpp) [208](../208.%20Implement%20Trie%20%28Prefix%20Tree%29.cpp) [211](../211.%20Design%20Add%20and%20Search%20Words%20Data%20Structure.py) [225](../225.%20Implement%20Stack%20using%20Queues.cpp) [232](../232.%20Implement%20Queue%20using%20Stacks.cpp) [295](../295.Find-Median-from-Data-Stream.cpp) [303](../303.%20Range%20Sum%20Query%20-%20Immutable.cpp) [307](../307.%20Range%20Sum%20Query%20-%20Mutable.cpp) [355](../355.%20Design%20Twitter.py) [380](../380.%20Insert%20Delete%20GetRandom%20O%281%29.cpp) [381](../381.%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.cpp) [677](../677.%20Map%20Sum%20Pairs.cpp) [703](../703.%20Kth%20Largest%20Element%20in%20a%20Stream.py) [715](../715.Range-Module.cpp) [729](../729.%20My%20Calendar.cpp) [981](../981.%20Time%20Based%20Key-Value%20Store.py) [2296](../2296.%20Design%20a%20Text%20Editor.cpp) | 18 |

## 樹

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 二元樹遍歷 (Tree DFS / BFS) | [94](../94.%20Binary%20Tree%20Inorder%20Traversal.cpp) [101](../101.%20Symmetric%20Tree.cpp) [104](../104.%20Maximum%20Depth%20of%20Binary%20Tree.cpp) [105](../105.%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.cpp) [106](../106.%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.cpp) [110](../110.%20Balanced%20Binary%20Tree.cpp) [111](../111.%20Minimum%20Depth%20of%20Binary%20Tree.cpp) [112](../112.%20Path%20Sum.cpp) [124](../124.%20Binary%20Tree%20Maximum%20Path%20Sum.cpp) [144](../144.%20Binary%20Tree%20Preorder%20Traversal.cpp) [145](../145.%20Binary%20Tree%20Postorder%20Traversal.cpp) [226](../226.%20Invert%20Binary%20Tree.cpp) [236](../236.%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree.cpp) [236-v2](../236.%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree%28ver2%29.cpp) [337](../337.%20House%20Robber%20III.cpp) [404](../404.%20Sum%20of%20Left%20Leaves.cpp) [437](../437.%20Path%20Sum%20III.cpp) [513](../513.%20Find%20Bottom%20Left%20Tree%20Value.cpp) [543](../543.%20Diameter%20of%20Binary%20Tree.cpp) [572](../572.%20Subtree%20of%20Another%20Tree.cpp) [617](../617.%20Merge%20Two%20Binary%20Trees.cpp) [637](../637.%20Average%20of%20Levels%20in%20Binary%20Tree.cpp) [671](../671.%20Second%20Minimum%20Node%20In%20a%20Binary%20Tree.cpp) [687](../687.%20Longest%20Univalue%20Path.cpp) [1123](../1123.%20Lowest%20Common%20Ancestor%20of%20Deepest%20Leaves.cpp) [2467](../2467.%20Most%20Profitable%20Path%20in%20a%20Tree.cpp) | 25 |
| 二元搜尋樹 (BST) | [95](../95.%20Unique%20Binary%20Search%20Trees%20II.cpp) [108](../108.%20Convert%20Sorted%20Array%20to%20Binary%20Search%20Tree.cpp) [109](../109.%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.cpp) [230](../230.%20Kth%20Smallest%20Element%20in%20a%20BST.cpp) [235](../235.%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.cpp) [501](../501.%20Find%20Mode%20in%20Binary%20Search%20Tree.cpp) [530](../530.%20Minimum%20Absolute%20Difference%20in%20BST.cpp) [538](../538.%20Convert%20BST%20to%20Greater%20Tree.cpp) [653](../653.%20Two%20Sum%20IV%20-%20Input%20is%20a%20BST.cpp) [669](../669.%20Trim%20a%20Binary%20Search%20Tree.cpp) | 10 |
| 樹形 DP (Tree DP) | [124](../124.%20Binary%20Tree%20Maximum%20Path%20Sum.cpp) [337](../337.%20House%20Robber%20III.cpp) [543](../543.%20Diameter%20of%20Binary%20Tree.cpp) [687](../687.%20Longest%20Univalue%20Path.cpp) [2925](../2925.%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.cpp) | 5 |
| 前綴樹 (Trie) | [208](../208.%20Implement%20Trie%20%28Prefix%20Tree%29.cpp) [211](../211.%20Design%20Add%20and%20Search%20Words%20Data%20Structure.py) [212](../212.%20Word%20Search%20II.py) [677](../677.%20Map%20Sum%20Pairs.cpp) | 4 |
| 線段樹 / 樹狀陣列 (Segment Tree / BIT) | [307](../307.%20Range%20Sum%20Query%20-%20Mutable.cpp) | 1 |

## 圖

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 圖的遍歷 (Graph / Grid DFS & BFS) | [79](../79.%20Word%20Search.py) [130](../130.%20Surrounded%20Regions.py) [133](../133.%20Clone%20Graph.py) [200](../200.%20Number%20of%20Islands.py) [207](../207.%20Course%20Schedule.cpp) [210](../210.%20Course%20Schedule%20II.cpp) [399](../399.%20Evaluate%20Division.py) [417](../417.%20Pacific%20Atlantic%20Water%20Flow.py) [547](../547.%20Number%20of%20Provinces.py) [695](../695.%20Max%20Area%20of%20Island.py) [785](../785.%20Is%20Graph%20Bipartite%3F.cpp) [886](../886.%20Possible%20Bipartition.cpp) [1559](../1559.%20Detect%20Cycles%20in%202D%20Grid.cpp) [1905](../1905.%20Count%20Sub%20Islands.cpp) [2467](../2467.%20Most%20Profitable%20Path%20in%20a%20Tree.cpp) [2925](../2925.%20Maximum%20Score%20After%20Applying%20Operations%20on%20a%20Tree.cpp) | 16 |
| BFS 最短路徑 (無權重) | [127](../127.%20Word%20Ladder.py) [787](../787.%20Cheapest%20Flights%20Within%20K%20Stops.py) [847](../847.%20Shortest%20Path%20Visiting%20All%20Nodes.cpp) [994](../994.%20Rotting%20Oranges.py) [1091](../1091.%20Shortest%20Path%20in%20Binary%20Matrix.py) | 5 |
| 拓撲排序 (Topological Sort) | [207](../207.%20Course%20Schedule.cpp) [210](../210.%20Course%20Schedule%20II.cpp) | 2 |
| 並查集 (Union Find) | [684](../684.%20Redundant%20Connection.cpp) | 1 |
| 加權最短路徑 (Dijkstra / Bellman-Ford) | [743](../743.%20Network%20Delay%20Time.py) [787](../787.%20Cheapest%20Flights%20Within%20K%20Stops.py) | 2 |
| 最小生成樹 (MST: Prim / Kruskal) | [1584](../1584.%20Min%20Cost%20to%20Connect%20All%20Points.py) | 1 |
| 進階圖論 (Euler Path / Tarjan) |  | 0 |

## 搜尋與分治

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 回溯 (Backtracking) | [17](../17.%20Letter%20Combinations%20of%20a%20Phone%20Number.py) [22](../22.%20Generate%20Parentheses.py) [39](../39.%20Combination%20Sum.py) [40](../40.%20Combination%20Sum%20II.py) [46](../46.%20Permutations.py) [77](../77.%20Combinations.py) [78](../78.%20Subsets.py) [79](../79.%20Word%20Search.py) [90](../90.%20Subsets%20II.py) [131](../131.%20Palindrome%20Partitioning.py) [212](../212.%20Word%20Search%20II.py) | 11 |
| 分治 (Divide and Conquer) | [105](../105.%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.cpp) [106](../106.%20Construct%20Binary%20Tree%20from%20Inorder%20and%20Postorder%20Traversal.cpp) [108](../108.%20Convert%20Sorted%20Array%20to%20Binary%20Search%20Tree.cpp) [109](../109.%20Convert%20Sorted%20List%20to%20Binary%20Search%20Tree.cpp) [241](../241.%20Different%20Ways%20to%20Add%20Parentheses.cpp) | 5 |

## 動態規劃

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 一維 DP (1D DP) | [45](../45.%20Jump%20Game%20II.py) [53](../53.%20Maximum%20Subarray.cpp) [70](../70.%20Climbing%20Stairs.cpp) [91](../91.%20Decode%20Ways.cpp) [95](../95.%20Unique%20Binary%20Search%20Trees%20II.cpp) [139](../139.%20Word%20Break.cpp) [152](../152.%20Maximum%20Product%20Subarray.py) [198](../198.%20House%20Robber.cpp) [213](../213.%20House%20Robber%20II.cpp) [279](../279.%20Perfect%20Squares.cpp) [300](../300.%20Longest%20Increasing%20Subsequence.cpp) [322](../322.%20Coin%20Change.cpp) [338](../338.%20Counting%20Bits.cpp) [343](../343.%20Integer%20Break.cpp) [376](../376.%20Wiggle%20Subsequence.cpp) [377](../377.%20Combination%20Sum%20IV.cpp) [413](../413.%20Arithmetic%20Slices.cpp) [646](../646.%20Maximum%20Length%20of%20Pair%20Chain.cpp) [650](../650.%202%20Keys%20Keyboard.cpp) [1696](../1696.%20Jump%20Game%20VI.cpp) [4141](../4141.%20Longest%20Subsequence%20With%20Prime%20Differences%20II.py) | 21 |
| 二維 DP (Grid / 雙字串 DP) | [10](../10.%20Regular%20Expression%20Matching.cpp) [62](../62.%20Unique%20Paths.cpp) [64](../64.%20Minimum%20Path%20Sum.cpp) [72](../72.%20Edit%20Distance.cpp) [97](../97.%20Interleaving%20String.py) [583](../583.%20Delete%20Operation%20for%20Two%20Strings.cpp) [1143](../1143.%20Longest%20Common%20Subsequence.cpp) | 7 |
| 背包 DP (Knapsack) | [322](../322.%20Coin%20Change.cpp) [377](../377.%20Combination%20Sum%20IV.cpp) [416](../416.%20Partition%20Equal%20Subset%20Sum.cpp) [474](../474.%20Ones%20and%20Zeroes.cpp) [494](../494.%20Target%20Sum.cpp) [518](../518.%20Coin%20Change%202.cpp) | 6 |
| 狀態機 DP (State Machine) | [121](../121.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.cpp) [122](../122.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.cpp) [123](../123.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20III.cpp) [188](../188.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20IV.cpp) [309](../309.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.cpp) [309-v2](../309.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.py) [714](../714.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Transaction%20Fee.cpp) [4146](../4146.%20Maximum%20Score%20With%20Switching%20and%20Decay%20Penalties%20I.py) | 7 |
| 區間 DP (Interval DP) | [241](../241.%20Different%20Ways%20to%20Add%20Parentheses.cpp) | 1 |
| 狀態壓縮 (Bitmask DP / BFS) | [847](../847.%20Shortest%20Path%20Visiting%20All%20Nodes.cpp) | 1 |

## 貪心、數學與位元

| 題型 | 我寫過的題號 | 題數 |
|---|---|---:|
| 貪心 (Greedy) | [11](../11.%20Container%20With%20Most%20Water.cpp) [45](../45.%20Jump%20Game%20II.py) [53](../53.%20Maximum%20Subarray.cpp) [55](../55.%20Jump%20Game.py) [121](../121.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.cpp) [122](../122.%20Best%20Time%20to%20Buy%20and%20Sell%20Stock%20II.cpp) [134](../134.%20Gas%20Station.py) [376](../376.%20Wiggle%20Subsequence.cpp) [406](../406.%20Queue%20Reconstruction%20by%20Height.cpp) [409](../409.%20Longest%20Palindrome.cpp) [435](../435.%20Non-overlapping%20Intervals.cpp) [452](../452.%20Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.cpp) [455](../455.%20Assign%20Cookies.cpp) [605](../605.%20Can%20Place%20Flowers.cpp) [621](../621.%20Task%20Scheduler.py) [646](../646.%20Maximum%20Length%20of%20Pair%20Chain.cpp) [650](../650.%202%20Keys%20Keyboard.cpp) [665](../665.%20Non-decreasing%20Array.cpp) [678](../678.%20Valid%20Parenthesis%20String.py) [680](../680.%20Valid%20Palindrome%20II.cpp) [763](../763.%20Partition%20Labels.cpp) [767](../767.%20Reorganize%20String.cpp) [769](../769.%20Max%20Chunks%20To%20Make%20Sorted.cpp) [846](../846.%20Hand%20of%20Straights.py) [1011](../1011.%20Capacity%20To%20Ship%20Packages%20Within%20D%20Days.cpp) [1673](../1673.%20Find%20the%20Most%20Competitive%20Subsequence.cpp) [1705](../1705.%20Maximum%20Number%20of%20Eaten%20Apples.cpp) [1792](../1792.%20Maximum%20Average%20Pass%20Ratio.cpp) [1899](../1899.%20Merge%20Triplets%20to%20Form%20Target%20Triplet.py) [3645](../3645.%20Maximum%20Total%20from%20Optimal%20Activation%20Order.cpp) [4139](../4139.%20Longest%20Subsequence%20With%20Prime%20Differences%20I.py) | 31 |
| 數學 (Math & Number Theory) | [2](../2.%20Add%20Two%20Numbers.py) [7](../7.%20Reverse%20Integer.cpp) [9](../9.%20Palindrome%20Number.cpp) [67](../67.%20Add%20Binary.cpp) [69](../69.%20Sqrt%28x%29.cpp) [149](../149.%20Max%20Points%20on%20a%20Line.cpp) [168](../168.%20Excel%20Sheet%20Column%20Title.cpp) [172](../172.%20Factorial%20Trailing%20Zeroes.cpp) [204](../204.%20Count%20Primes.cpp) [231](../231.%20Power%20of%20Two.cpp) [268](../268.%20Missing%20Number.cpp) [279](../279.%20Perfect%20Squares.cpp) [326](../326.%20Power%20of%20Three.cpp) [342](../342.%20Power%20of%20Four.cpp) [343](../343.%20Integer%20Break.cpp) [367](../367.%20Valid%20Perfect%20Square.cpp) [397](../397.%20Integer-Replacement.cpp) [405](../405.%20Convert%20a%20Number%20to%20Hexadecimal.cpp) [415](../415.%20Add%20Strings.cpp) [462](../462.%20Minimum%20Moves%20to%20Equal%20Array%20Elements%20II.cpp) [504](../504.%20Base%207.cpp) [628](../628.%20Maximum%20Product%20of%20Three%20Numbers.cpp) [633](../633.%20Sum%20of%20Square%20Numbers.cpp) [650](../650.%202%20Keys%20Keyboard.cpp) [667](../667.%20Beautiful%20Arrangement%20II.cpp) [4139](../4139.%20Longest%20Subsequence%20With%20Prime%20Differences%20I.py) [4141](../4141.%20Longest%20Subsequence%20With%20Prime%20Differences%20II.py) | 27 |
| 位元運算 (Bit Manipulation) | [78](../78.%20Subsets.py) [136](../136.%20Single%20Number.cpp) [190](../190.%20Reverse%20Bits.cpp) [231](../231.%20Power%20of%20Two.cpp) [260](../260.%20Single%20Number%20III.cpp) [268](../268.%20Missing%20Number.cpp) [318](../318.%20Maximum%20Product%20of%20Word%20Lengths.cpp) [338](../338.%20Counting%20Bits.cpp) [342](../342.%20Power%20of%20Four.cpp) [371](../371.%20Sum%20of%20Two%20Integers.cpp) [397](../397.%20Integer-Replacement.cpp) [405](../405.%20Convert%20a%20Number%20to%20Hexadecimal.cpp) [461](../461.%20Hamming%20Distance.cpp) [476](../476.%20Number%20Complement.cpp) [693](../693.%20Binary%20Number%20with%20Alternating%20Bits.cpp) | 15 |
| 博弈 (Game Theory) |  | 0 |
| 矩陣與模擬 (Matrix & Simulation) | [74](../74.%20Search%20a%202D%20Matrix.py) [130](../130.%20Surrounded%20Regions.py) [240](../240.%20Search%20a%202D%20Matrix%20II.cpp) [378](../378.%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.cpp) [566](../566.%20Reshape%20the%20Matrix.cpp) [766](../766.%20Toeplitz%20Matrix.cpp) [1801](../1801.%20Number%20of%20Orders%20in%20the%20Backlog.cpp) [1834](../1834.%20Single-Threaded%20CPU.cpp) | 8 |
