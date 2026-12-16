class Solution:
    def longestPalindrome(self, s: str) -> str:
        ss = "@"
        for c in s:
            ss += c+'@'
        ss = '%' + ss + '&'

        longDiameter = [0] * len(ss)
        rightEdge = 0
        center = 0
        maxDiameter = 0
        maxDIndex = -1
        for i in range(1, len(ss)-1):
            if i <= rightEdge:
                longDiameter[i] = min(rightEdge-i, longDiameter[center*2-i])
            while ss[i - longDiameter[i]-1] == ss[i + longDiameter[i]+1]:
                longDiameter[i] += 1
            if i + longDiameter[i] > rightEdge:
                rightEdge = i +longDiameter[i]
                center = i
            
            if maxDiameter < longDiameter[i]:
                maxDiameter = longDiameter[i]
                maxDIndex = i

            start = (maxDIndex - maxDiameter)//2
        return s[start:start+maxDiameter]
                
"""
Comment:
Manacher algo.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(n)
"""
"""
class Solution:
    def longestPalindrome(self, s: str) -> str:
        maxPal = ""
        for i in range(len(s)):
            # odd
            left, right = i,i
            while left >= 0 and right < len(s):
                if s[left] != s[right]:
                    break
                left -= 1
                right += 1
            substr = s[left+1:right]
            if len(maxPal) < len(substr):
                maxPal = substr
            
            # even
            if i < len(s)-1 and s[i] == s[i+1]:
                left, right = i, i+1
            while left >= 0 and right < len(s):
                if s[left] != s[right]:
                    break
                left -= 1
                right += 1
            substr = s[left+1:right]
            if len(maxPal) < len(substr):
                maxPal = substr

        return maxPal
"""
"""
Comment:
Allow every char to be the center and caculate the longest palindromic.
Time Complexity:Ｏ(n^2)
Space Complexity:Ｏ(1)
"""
