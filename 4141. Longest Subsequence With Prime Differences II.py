class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        maxDiff = max(nums) - min(nums)
        if maxDiff == 0 or maxDiff == 1:
            return 1
        prime = [True] * (maxDiff+1)
        prime[0] = False
        prime[1] = False
        for i in range(2, int(maxDiff ** 0.5)+1):
            if prime[i]:
                for j in range(i+i, maxDiff+1, i):
                    prime[j] = False
        
        dp = [1] * len(nums)
        for i in range(1, len(nums)):
            maxCnt = 1
            for j in range(i):
                if prime[abs(nums[j] - nums[i])]:
                    maxCnt = max(maxCnt, dp[j] + 1)
            dp[i] = maxCnt
        return max(dp)

"""
Comment:
First, I make a prime list that represent all the prime number under maximum difference. Then, I use a dp algo to solve the problem. dp[i] represent that the maxium count under the rule when the subsequence end at index i. So dp[i] would be the maximum of dp[0] to dp[i-1] plus 1 and each end element should follow the diff prime rule. Finally, the maximum of all dp list is the answer.
Time Complexity:Ｏ(n^2 + DloglogD), D = max diff
Space Complexity:Ｏ(n+D)
"""
