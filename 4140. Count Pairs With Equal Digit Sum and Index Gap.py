class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        if len(nums) == 1:
            return 0
        if d > len(nums):
            return 0
        ds = []
        h = {}
        for i in range(len(nums)):
            n = nums[i]
            sum = 0
            while n != 0:
                sum += n%10
                n = n // 10
            ds.append(sum)
            h[sum] = h.get(sum, 0) + 1

        forbid = {}
        for a in range(0, d):
            forbid[ds[a]] = forbid.get(ds[a], 0) + 1

        cnt = 0
        for x in range(len(ds)):
            cur = ds[x]
            cnt += h[cur] - forbid[cur]
            nextFIndex = x+d
            if nextFIndex < len(ds):
                forbid[ds[nextFIndex]] = forbid.get(ds[nextFIndex], 0) + 1
        return cnt
"""
Comment:
First, I build a digit sum array and use a hash table to store all the digit sum count. Then, I maintain a pointer to represent the first element of pair, and all the element behind the pointer is forbidden to make pair. After going through all the element, I can get the count of the pair.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(n)
"""
