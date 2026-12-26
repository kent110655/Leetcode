# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def isValidBST(self, root: TreeNode | None) -> bool:
        lastVal = float("-INF")
        result = True
        def dfs(node):
            nonlocal result, lastVal
            if not node:
                return
            dfs(node.left)
            if lastVal >= node.val:
                result = False
            lastVal = node.val
            dfs(node.right)
        dfs(root)
        return result

"""
Comment:
I use inorder traversal to go through all the node and record the inorder sequence. Then I check the inorder array whether the sequence is the strickly increasing or not. Then I can detemine the tree is the binary search tree or not.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(h), tree height(recursive depth)
"""

"""
class Solution:
    def isValidBST(self, root: TreeNode | None) -> bool:
        def check(node, start, end):
            if not node:
                return True
            if not (start < node.val < end):
                return False
            return check(node.left, start, node.val) and check(node.right, node.val, end)
        return check(root, float("-INF"), float("INF"))
Comment:
I use a recursive algo to check all the node in the tree. And pass the start and end to check the legal of the binart search tree.
Time Complexity:Ｏ(n)
Space Complexity:Ｏ(h), tree height(recursive depth)
"""
