class Solution:
    def isNStraightHand(self, hand: list[int], groupSize: int) -> bool:
        N = len(hand)
        if N % groupSize != 0:
            return False
        count = Counter(hand)
        heap = list(count.keys())
        heapq.heapify(heap)
        while heap:
            start = heap[0]
            for card in range(start, start+groupSize):
                if count[card] == 0:
                    return False
                count[card] -= 1
                if count[card] == 0:
                    if heap[0] != card:
                        return False # gap
                    heapq.heappop(heap)
        return True

"""
Comment:
I use a Greedy algo to solve it. I use a priority queue (min heap) to find the minium card to be the first card in a group. Then I maintain the count dictionary and min heap. After I go through all the group, I can determine the result.
Time Complexity:Ｏ(n+m+m*logm), n: count of cards
Space Complexity:Ｏ(m), m: different type of cards
"""

"""
Algo 1:
class Solution:
    def isNStraightHand(self, hand: list[int], groupSize: int) -> bool:
        N = len(hand)
        if N % groupSize != 0:
            return False
        heapq.heapify(hand)
        while hand:
            pre = heapq.heappop(hand)
            stack = []
            cnt = 1
            while cnt < groupSize:
                if hand == []:
                    return False
                cur = heapq.heappop(hand)
                if cur == pre:
                    stack.append(cur)
                elif cur == pre+1:
                    cnt += 1
                    pre = cur
                else:
                    return False
            while stack:
                heapq.heappush(hand, stack.pop())
        return True
"""

"""
Algo 2:
class Solution:
    def isNStraightHand(self, hand: list[int], groupSize: int) -> bool:
        N = len(hand)
        if N % groupSize != 0:
            return False
        count = Counter(hand)
        heap = list(count.keys())
        heapq.heapify(heap)
        while heap:
            stack = []
            pre = heapq.heappop(heap)
            count[pre] -= 1
            if count[pre] > 0:
                stack.append(pre)
            cnt = 1
            while cnt < groupSize:
                if heap == []:
                    return False
                cur = heapq.heappop(heap)
                if cur == pre+1:
                    count[cur] -= 1
                    if count[cur] > 0:
                        stack.append(cur)
                    cnt += 1
                    pre = cur
                else:
                    return False
            while stack:
                heapq.heappush(heap, stack.pop())
        return True
"""
