class Solution:
    def maxScore(self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]) -> int:
        E = len(events)
        # dp[state][k]
        dp = [[float("-INF")]*(E+1) for _ in range(3)]

        for s in range(3):
            dp[s][1] = events[0][s]

        for i in range(1, E):
            snapshot = [max(dp[pre]) for pre in range(3)]
            for s in range(3):
                e = events[i][s]
                # stay
                for k in range(i, 0, -1):
                    dp[s][k+1] = dp[s][k] + e - decay[s]*k
                # move
                maxMoveScore = float("-INF")
                for pre in range(3):
                    if pre != s:
                        maxMoveScore = max(maxMoveScore, snapshot[pre] + e - transitionCost[pre][s])
                dp[s][1] = maxMoveScore
                
        return max(max(dp[s]) for s in range(3))
"""
Comment:
Use 2D dp array to decrease the space complexity. Use snapshot and reverse sequence to avoid use the wrong element in dp array.
Time Complexity:Ｏ(E^2)
Space Complexity:Ｏ(E)
"""


"""
class Solution:
    def maxScore(self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]) -> int:
        E = len(events)
        # dp[event][state][k]
        dp = [[[float("-INF")]*(i+2) for _ in range(3)] for i in range(E)]

        for s in range(3):
            dp[0][s][1] = events[0][s]

        for i in range(1, E):
            for s in range(3):
                e = events[i][s]
                # move
                for pre in range(3):
                    if pre != s:
                        dp[i][s][1] = max(dp[i][s][1], max(dp[i-1][pre]) + e - transitionCost[pre][s])
                # stay
                for k in range(1, i+1):
                    dp[i][s][k+1] = dp[i-1][s][k] + e - decay[s]*k

        return max(max(dp[E-1][s]) for s in range(3))
Comment:
I use a dp[i][s][k] to represent the maxium score in i th event and i th state is s and the state s stay for k times continueously. Then I go through all the element and do the transitions all the possible value in 3D dp array. Then the maxium of dp[final][each state][each k] would be the answer.
Time Complexity:Ｏ(E*3*E) = Ｏ(E^2)
Space Complexity:Ｏ(E*3*E) = Ｏ(E^2)
"""
