class Solution:
    def maxFrequency(self, nums: list[int], k: int) -> int:
        snums = sorted(nums)
        maxF = 1
        left = 0
        windowSum = 0
        for right in range(len(snums)):
            target = snums[right]
            windowSum += snums[right]
            targetSum = target * (right-left+1)
            while targetSum - windowSum > k:
                windowSum -= snums[left]
                targetSum -= target
                left += 1
            maxF = max(maxF, right-left+1)
        return maxF
"""
Comment:
First, I sort the nums. Andd I use a sliding window to solve the problem. I maintain a left pointer and a right pointer to represent the legal interval which the right pointer is the target and other element should become the target. In the proccess, left and right pointer never go back so the time complexity in this part would be Ｏ(n). sorting would be Ｏ(nlogn).
Time Complexity:Ｏ(nlogn)
Space Complexity:Ｏ(n), sort array
"""
