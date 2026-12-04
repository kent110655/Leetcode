class Solution:
    def jump(self, nums: list[int]) -> int:
        N = len(nums)
        if N == 1:
            return 0
        curMaxPosi = 0
        nextMaxPosi = 0
        jumpCnt = 1
        for i in range(N):
            if i <= curMaxPosi:
                nextMaxPosi = max(nextMaxPosi, i+nums[i])
                if nextMaxPosi >= N-1:
                    return jumpCnt
            if i == curMaxPosi:
                jumpCnt += 1
                curMaxPosi = nextMaxPosi
        return -1

"""
Comment:
I use the Greedy Algo. Maintain each jump count stage, and if the next max position arrive the target, the next jump count would be the answer.
Time Complexity:Ｏ(n)
Space Cpomplexity:Ｏ(1)
"""

"""
class Solution:
    def jump(self, nums: list[int]) -> int:
        N = len(nums)
        if N == 1:
            return 0
        dp = [float("INF")] * N
        dp[0] = 0
        for i in range(1, N):
            for j in range(0, i):
                if j + nums[j] >= i:
                    dp[i] = min(dp[i], dp[j]+1)
        return dp[N-1]
Comment:
Use the Dynamic Programing Algo.
dp[i]: the min jump count
Time Complexity:Ｏ(n^2)
Space Complexity:Ｏ(n)
"""
