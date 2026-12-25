class Solution:
    def maxProfit(self, k: int, prices: list[int]) -> int:
        N = len(prices)
        hold = [float("-INF")]*(k+1)
        free = [0]*(k+1)
        hold[1] = -prices[0]
        free[0] = 0
        for i in range(1, N):
            for ki in range(1, k+1):
                hold[ki] = max(hold[ki], free[ki-1]-prices[i])
                free[ki] = max(free[ki], hold[ki]+prices[i])
        return max(free)
"""
Comment:
State DP. Use hold and free ap array to represent the state of each stage. Hold means that it is holding the stock inculde buying the stock today or just holding from the past. Free means that it doesn't have the stock inculde selling the stock today or just doing nothing. Otherwise, I maintain an additional dimension to represent the times of the transactions. After completing the dp array, the maxium of free value in every times of transaction would be the answer.
Time Complexity:Ｏ(n*k)
Space Complexity:Ｏ(k)
"""

"""
class Solution:
    def maxProfit(self, k: int, prices: list[int]) -> int:
        N = len(prices)
        hold = [[float("-INF")]*(k+1) for _ in range(N)]
        free = [[0]*(k+1) for _ in range(N)]
        hold[0][1] = -prices[0]
        free[0][0] = 0
        for i in range(1, N):
            for ki in range(1, k+1):
                hold[i][ki] = max(hold[i-1][ki], free[i-1][ki-1]-prices[i])
                free[i][ki] = max(free[i-1][ki], hold[i-1][ki]+prices[i])
        return max(free[N-1])
"""
