class Solution:
    def decodeString(self, s: str) -> str:
        st = []
        curRepeat = ""
        curS = ""
        for c in s:
            if c.isdigit():
                curRepeat += c
            elif c == '[':
                st.append((int(curRepeat), curS))
                curS = ""
                curRepeat = ""
            elif c == ']':
                preRepeat, preS = st.pop()
                curS = preS + curS * preRepeat
            else:
                curS += c
        return curS
        
"""
class Solution:
    def decodeString(self, s: str) -> str:
        st = []
        for c in s:
            if c == ']':
                code = []
                t = st.pop()
                while t != '[':
                    code.append(t)
                    t = st.pop()
                
                # number
                repeatL = []
                while st:
                    tr = st.pop()
                    if tr.isdigit():
                        repeatL.append(tr)
                    else: # not integer element
                        st.append(tr)
                        break
                repeatL.reverse()
                repeat = int("".join(repeatL))

                for r in range(repeat):
                    temptC = code.copy()
                    for co in range(len(code)):
                        st.append(temptC.pop())
            else:
                st.append(c)
        ans = []
        while st:
            ans.append(st.pop())
        ans.reverse()
        return "".join(ans)
Comment:
I use a stack to solve this problem. I put every char into the stack until I encounter the ']'. Then I pop the element and handle the repeat number and the string which need to repeat. After handling, I push the result into the stack again. Finally, I can get the answer from the stack.
Time Complexity:Ｏ(L), L: length of output
Space Complexity:Ｏ(L)
"""
