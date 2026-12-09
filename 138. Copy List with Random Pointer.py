"""
# Definition for a Node.
class Node:
    def __init__(self, x: int, next: 'Node' = None, random: 'Node' = None):
        self.val = int(x)
        self.next = next
        self.random = random
"""

class Solution:
    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':
        if head == None:
            return None
        ans = Node(head.val)
        mapping = {}
        mapping[head] = ans
        mapping[None] = None
        po = head
        pn = ans
        while po != None:
            if po.next not in mapping:
                nNode = Node(po.next.val)
                mapping[po.next] = nNode
            else:
                nNode = mapping[po.next]
            
            if po.random not in mapping:
                rNode = Node(po.random.val)
                mapping[po.random] = rNode
            else:
                rNode = mapping[po.random]
            pn.next = nNode
            pn.random = rNode
            po = po.next
            pn = pn.next
        return ans
"""
Comment:
I use a hash table to record the mapping of the origin node and the copy node. Then I use a origin pointer and a new pointer to go through all the node and create the node which is not created. And then set the link to the correct point.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(n)
"""
