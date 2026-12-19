class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        if len(nums) == 1:
            return 0
        ans = 0
        h = {}
        for i in range(len(nums)):
            h[nums[i]] = h.get(nums[i], 0) + 1
        for n, cnt in h.items():
            if cnt > 1:
                ans += cnt-1
        return ans
