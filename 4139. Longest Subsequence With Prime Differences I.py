class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        N = len(nums)
        return (N-1) // 2 + 1
