class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        start = 0
        end = len(nums)-1
        target = k-1
        while True:
            leftEdge = start
            rightEdge = end
            cur = start
            pivot = nums[random.randint(start,end)]
            while cur <= rightEdge:
                if nums[cur] > pivot:
                    nums[leftEdge], nums[cur] = nums[cur], nums[leftEdge]
                    leftEdge += 1
                    cur += 1
                elif nums[cur] < pivot:
                    nums[rightEdge], nums[cur] = nums[cur], nums[rightEdge]
                    rightEdge -= 1
                else:
                    cur += 1

            if leftEdge <= target <= rightEdge:
                return nums[target]
            elif target > rightEdge:
                start = rightEdge+1
            else:
                end = leftEdge-1

"""
Comment:
I use a quick select algo to solve this problem. To avoid the duplicate situation, I choose the 3-way partition method instead of normal 2-way partition. Use three pointers to separate three intervals. start to leftEdge is the interval of bigger than pivot part. end to rightEdge is the interval of smaller than pivot part. leftEdge to rightEdge is the interval of equal to pivot part. Use a cur pointer to represent the current handle position. So cur to rightEdge is the interval that haven't been handled. Handle each position and compare to pivot and swap the number to the correct position. After going through all the positon, check the target k is available or not. If not, do the same action to the part including target until finding the target k.
Time Complexity:Ｏ(n), expectation, worst:Ｏ(n^2)
Space Complexity:Ｏ(1)
"""
