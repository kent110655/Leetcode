class Solution:
    def insert(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
        ans = []
        mergeI = [newInterval[0], newInterval[1]]
        addMerge = False
        for interval in intervals:
            if interval[1] < mergeI[0]:
                ans.append(interval)
            elif interval[0] > mergeI[1]:
                if not addMerge:
                    ans.append(mergeI)
                    addMerge = True
                ans.append(interval)
            else:
                mergeI[0] = min(mergeI[0], interval[0])
                mergeI[1] = max(mergeI[1], interval[1])
        if not addMerge:
            ans.append(mergeI)
        return ans
"""
Comment:
I go through all the interval, and I check each interval whether it is overlap with newInterval. If it is overlap, I would merge the interval into the newInterval. If it is not overlap, I would just go through it. If the interval is not overlap and it cannot be overlap with newInterval in the future, I would add the newInterval into the ans list.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(n)
"""
