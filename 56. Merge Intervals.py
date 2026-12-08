class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        si = sorted(intervals)
        ans = []
        cur = si[0]
        for interval in si:
            if interval[0] > cur[1]:
                ans.append(cur)
                cur = interval
            elif interval[1] < cur[0]:
                ans.append(interval)
            else:
                cur[0] = min(cur[0], interval[0])
                cur[1] = max(cur[1], interval[1])
        ans.append(cur)
        return ans

"""
Comment:
First, I sort the intervals by the start point of interval. Then I go through all the intervals and maintain a current interval at the same time. If the next interval has a overlap with the current interval, I would merge the next interval and current interval. If there is no overlap, I would push the current interval into the answer list and update the current interval to next interval. After going through all the intervals, push the final current interval to the answer list.
Time Complexity:Ｏ(nlogn), sort
Space Complexity:Ｏ(1)

"""
