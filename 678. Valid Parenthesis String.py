class Solution:
    def checkValidString(self, s: str) -> bool:
        maxCnt = 0
        minCnt = 0

        for c in s:
            if c == '(':
                maxCnt += 1
                minCnt += 1
            elif c == ')':
                maxCnt -= 1
                minCnt -= 1
            else:
                maxCnt += 1
                minCnt -= 1
            if maxCnt < 0:
                return False
            if minCnt < 0:
                minCnt = 0
        return minCnt == 0

"""
Comment:
Use two counterto represent the range to caculate the count of '('. In the valid preccess, the maxCnt should always be positive, and the minCnt should cut the path which is less than zero. Finally, check the minCnt would be the zero if the string is valid.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(1)
"""
