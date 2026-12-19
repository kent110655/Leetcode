class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        N1 = len(s1)
        N2 = len(s2)
        if N1+N2 != len(s3):
            return False
        dp = [False]*(N1+1)
        for j in range(N2+1):
            for i in range(N1+1):
                if i == 0 and j == 0:
                    dp[i] = True
                    continue
                from_left, from_down = False, False
                if j > 0 and dp[i] and s2[j-1]==s3[i+j-1]:
                    from_left = True
                if i > 0 and dp[i-1] and s1[i-1]==s3[i+j-1]:
                    from_down = True
                dp[i] = from_left or from_down
        return dp[N1]

"""
Comment:
Use one dimension dp array to handle this question. Because in every stage I just need from_left and from_down element in 2D array. So I can use dp[i-1] to represent the from_down and use previous dp[i] to represent the from_left. Then I can use 1 D array to solve it.
Time Complexity:Ｏ(N1*N2)
Space Complexity:Ｏ(N1)
"""

"""
class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        N1 = len(s1)
        N2 = len(s2)
        if N1+N2 != len(s3):
            return False
        dp = [[False]*(N1+1) for _ in  range(N2+1)]
        dp[0][0] = True

        for i in range(N2+1):
            for j in range(N1+1):
                if i > 0 and dp[i-1][j] and s2[i-1] == s3[i+j-1]:
                    dp[i][j] = True
                if j > 0 and dp[i][j-1] and s1[j-1] == s3[i+j-1]:
                    dp[i][j] = True
        return dp[N2][N1]
Comment:
Think the situation to a two dimention array dp. Every point dp[i][j] represent whether s3 (i+j) element is consist of s1 j element and s2 i element. Then use the DP algo. to solve the problem.
Time Complexity:Ｏ(N1*N2)
Space Complexity:Ｏ(N1*N2)
"""
