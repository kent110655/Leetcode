class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        cnt = 0
        record = {0:1}
        preSum = 0
        for i in range(len(nums)):
            preSum += nums[i]
            if (preSum - k) in record:
                cnt += record[preSum - k]
            record[preSum] = record.get(preSum, 0) + 1
        return cnt
"""
Comment:
Use prefix sum and hash table to solve the problem. If the prefix sum - k appeared in past, it means the subarray is matched. So I go through all the prefix sum and record the count of the prefix sum in order to check the past. After going through all the prefix sum, I can get the count of the matched subarray.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(n)
"""
