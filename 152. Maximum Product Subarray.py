class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        N = len(nums)
        maxP, minP = nums[0], nums[0]
        finalMax = maxP
        for i in range(1,N):
            pre_max = maxP
            pre_min = minP
            maxP = max(pre_max*nums[i], pre_min*nums[i], nums[i])
            minP = min(pre_max*nums[i], pre_min*nums[i], nums[i])
            finalMax = max(finalMax, maxP)
        return finalMax
"""
Comment:
Use DP algo to solve it. dp[i] means that the i th element should be chosen and record the max product and min product. Then the next part would based on previous max dp[i-1] and min dp[i-1] and the i th element. After going through all the element, I can detemine the answer of the max product in dp array. And I also can use two value to replace the dp array to reduce space complexity.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(1)
"""


""" 
method1
class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        N = len(nums)
        dp = [[float("-INF"),float("INF")] for _ in range(N)]
        dp[0] = [nums[0],nums[0]]
        maxP = dp[0][0]
        for i in range(1,N):
            dp[i][0] = max(dp[i-1][0]*nums[i], dp[i-1][1]*nums[i], nums[i])
            dp[i][1] = min(dp[i-1][0]*nums[i], dp[i-1][1]*nums[i], nums[i])
            maxP = max(maxP, dp[i][0])
        return maxP
"""
