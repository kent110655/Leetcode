class Solution:
    def canJump(self, nums: list[int]) -> bool:
        maxPosi = 0
        if len(nums) == 1:
            return True
        for i in range(len(nums)-1):
            if i > maxPosi:
                return False
            maxPosi = max(maxPosi, i+nums[i])
            if maxPosi >= len(nums)-1:
                return True
        return False
"""
Comment:
I maintain a maxPosi to represent the most far position that can arrive. After going through n-1 element, I can determine whether the final position is arrival or not.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(1)

"""
