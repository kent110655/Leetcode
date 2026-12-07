class Solution:
    def mergeTriplets(self, triplets: list[list[int]], target: list[int]) -> bool:
        cur = [0,0,0]
        for t in triplets:
            isValid = True
            for i in range(3):
                if t[i] > target[i]:
                    isValid = False
            if isValid:
                for j in range(3):
                    cur[j] = max(cur[j], t[j])
            if cur == target:
                return True
        return False
            
"""
Comment:
I use a greedy algo. I go through all the triplets, and check each element cannot bigger than target. After checking all the triplets, I can detemine whether the target is possible to arrive.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(1)
"""
