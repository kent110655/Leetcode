class Solution:
    def calcEquation(self, equations: List[List[str]], values: List[float], queries: List[List[str]]) -> List[float]:
        adj = defaultdict(list)
        for i in range(len(equations)):
            adj[equations[i][0]].append((equations[i][1], values[i]))
            adj[equations[i][1]].append((equations[i][0], 1/values[i]))
        record = {}
        part = {}
        notUsed = set(adj.keys())
        q = deque()
        partNo = 1
        while notUsed:
            start = notUsed.pop()
            q.appendleft(start)
            notUsed.add(start)
            while q:
                cur = q.pop()
                part[cur] = partNo
                if cur not in notUsed:
                    continue
                for e in adj[cur]:
                    part[e[0]] = partNo
                    if cur in record and e[0] not in record:
                        record[e[0]] = record[cur] / e[1]
                    elif cur not in record and e[0] in record:
                        record[cur] = record[e[0]] * e[1]
                    elif cur not in record and e[0] not in record:
                        record[e[0]] = 1
                        record[cur] = e[1]
                    if e[0] in notUsed:
                        q.appendleft(e[0])
                notUsed.remove(cur)
            partNo += 1
            
        ans = []
        for q in queries:
            a = record.get(q[0], False)
            b = record.get(q[1], False)
            pa = part.get(q[0], False)
            pb = part.get(q[1], False)
            if a == False or b == False:
                ans.append(-1.0)
            elif pa != pb:
                ans.append(-1.0)
            else:
                ans.append(a/b)
        return ans

"""
Comment:
I use a graph to represent the relationship between the number. The equations represent the edge and the numbers represent the node. Then I go through all the node by BFS and record the assumption number in hash table. Because I use BFS algo. and notUsed hash table to keep that there is only node to add into queue in each conntion part. So the assumption number in the same connection part would be correct. Then I also used a part hash table to record the connection part number to check whether the nodes is belong to a connection part or not. Finally, I caculate the queries one by one and check the node is existed or in the same connection part.
Time Complexity:Ｏ(V+E+Q)
Space Complexity:Ｏ(V+E)
"""
