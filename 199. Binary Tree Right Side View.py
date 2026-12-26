# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def rightSideView(self, root: TreeNode | None) -> list[int]:
        ans = []
        q = deque()
        q.appendleft((root, 0))
        lastLevel = -1
        while q:
            node, level = q.pop()
            if not node:
                continue
            if lastLevel != level:
                ans.append(node.val)
            lastLevel = level

            q.appendleft((node.right,level+1))
            q.appendleft((node.left, level+1))
        return ans
"""
Comment:
I use BFS to traverse all the node and record the first node in each level.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(w), w:wide of tree
"""
