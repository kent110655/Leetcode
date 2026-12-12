class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        N = len(prices)
        if N == 1:
            return 0
        hold = -prices[0]
        sold = 0
        rest = 0
        for i in range(1, len(prices)):
            pre_hold, pre_sold, pre_rest = hold, sold, rest
            hold = max(pre_rest - prices[i], pre_hold)
            sold = pre_hold + prices[i]
            rest = max(pre_rest, pre_sold)
        return max(hold, sold, rest)
"""
hold[i]:第i個屬於買了不賣的狀態時的最大收益
rest[i]:第i個屬於賣了以後不動作的狀態時的最大收益
sold[i]:第i個屬於剛賣了的狀態時的最大收益
"""
