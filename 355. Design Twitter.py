class Twitter:

    def __init__(self):
        self.Tweet = defaultdict(list)
        self.Follow = defaultdict(set)
        self.Time = defaultdict(int)
        self.curTime = 0       

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.Tweet[userId].append(tweetId)
        self.Time[tweetId] = self.curTime
        self.curTime -= 1

    def getNewsFeed(self, userId: int) -> list[int]:
        relatedUser = self.Follow[userId]
        relatedUser.add(userId)
        tweetList = []
        for user in relatedUser:
            for t in self.Tweet[user]:
                tweetList.append((self.Time[t], t))
        heapq.heapify(tweetList)

        recent = []
        for _ in range(10):
            if tweetList == []:
                break
            recent.append(heapq.heappop(tweetList)[1])
        return recent

    def follow(self, followerId: int, followeeId: int) -> None:
        self.Follow[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followeeId in self.Follow[followerId]:
            self.Follow[followerId].remove(followeeId)


# Your Twitter object will be instantiated and called as such:
# obj = Twitter()
# obj.postTweet(userId,tweetId)
# param_2 = obj.getNewsFeed(userId)
# obj.follow(followerId,followeeId)
# obj.unfollow(followerId,followeeId)

"""
Comment:
I use a dictionary to store the Tweet. The key is the userId, and the value is an array to store the tweet. Then I use a dictionary to store the relationship of follower and followee. And the value of the dictionary is a set which store the followee. Then I use a dictionary to store the time which is the time of saving the tweet. In getNewsFeed function, I find the related user first, and I combine the tweetID and Time into a min heap. And then pop ten times. That would be the answer.
Time Complexity:Ｏ(T), T: cnt of tweet
Space Complexity:Ｏ(N), N: follow + tweet
"""
