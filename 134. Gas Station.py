class Solution:
    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:
        N = len(gas)
        diffSum = 0
        for i in range(N):
            diffSum += gas[i] - cost[i]
        if diffSum < 0:
            return -1
        
        st = 0
        while st < N:
            tank = 0
            for j in range(N):
                index = (st + j) % N
                tank += gas[index] - cost[index]
                if tank < 0:
                    st = index
                    break
            if tank >= 0:
                return st
            st += 1
        return -1

"""
Comment:
Use the Greedy algo. First, check the diff sum to make sure whole gas is enough to cover the cost. Second, caculate the accumulation of tank in different start point. If the accumulation is less than zero, the start point is invalid. And the point between the start point and the last point are also invalid too. If I choose the point between these two point, the tank would be less than this stage and the tank would be less than zero at the same last point. So I can skip the points and start from next point.
Time Complexity:Ｏ(n), every point would be a start point at most once
Space Complexity:Ｏ(1)
"""
