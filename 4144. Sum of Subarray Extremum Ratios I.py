class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        N = len(nums)
        ans = 0.0
        for i in range(N):
            for j in range(i, N):
                mx = max(nums[i:j+1])
                mn = min(nums[i:j+1])
                ans += float(mx) / float(mn)
        return ans
