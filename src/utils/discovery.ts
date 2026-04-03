import type { Post } from "../types/parabloo";

const interestTopicWeights: Record<string, Record<string, number>> = {
  Macroeconomics: {
    Economy: 4,
    Policy: 3,
    Markets: 2,
    Data: 1,
  },
  Stocks: {
    Markets: 4,
    Investing: 3,
    Business: 2,
  },
  Banking: {
    Markets: 3,
    Business: 3,
    Economy: 2,
    Investing: 1,
  },
  Policy: {
    Policy: 4,
    Economy: 3,
    Data: 1,
  },
  FX: {
    Economy: 4,
    Markets: 3,
    Policy: 2,
  },
  Crypto: {
    Crypto: 5,
    Markets: 1,
  },
  "Personal Finance": {
    "Personal Finance": 5,
    Investing: 3,
  },
  "Nigeria Business": {
    Business: 4,
    Economy: 3,
    Policy: 2,
    Markets: 1,
  },
};

export function getPreferredTopicWeights(selectedInterests: string[]) {
  const weights = new Map<string, number>();

  for (const interest of selectedInterests) {
    const topicWeights = interestTopicWeights[interest];

    if (!topicWeights) {
      continue;
    }

    for (const [topic, score] of Object.entries(topicWeights)) {
      weights.set(topic, (weights.get(topic) ?? 0) + score);
    }
  }

  return weights;
}

export function sortPostsForYou(posts: Post[], selectedInterests: string[]) {
  const topicWeights = getPreferredTopicWeights(selectedInterests);
  const indexedPosts = posts.map((post, index) => ({
    index,
    post,
    score: topicWeights.get(post.topic) ?? 0,
  }));

  return indexedPosts
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return left.index - right.index;
    })
    .map((item) => item.post);
}

export function getMatchingPosts(posts: Post[], selectedInterests: string[]) {
  const topicWeights = getPreferredTopicWeights(selectedInterests);

  return posts.filter((post) => (topicWeights.get(post.topic) ?? 0) > 0);
}

export function sortPostsFollowing(posts: Post[], followedTopics: string[], followedAuthors: string[]) {
  const indexedPosts = posts.map((post, index) => {
    const topicScore = followedTopics.includes(post.topic) ? 2 : 0;
    const authorScore = followedAuthors.includes(post.username) ? 3 : 0;

    return {
      index,
      post,
      score: authorScore + topicScore,
    };
  });

  return indexedPosts
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return left.index - right.index;
    })
    .map((item) => item.post);
}

export function getFollowingPosts(posts: Post[], followedTopics: string[], followedAuthors: string[]) {
  return posts.filter(
    (post) => followedTopics.includes(post.topic) || followedAuthors.includes(post.username)
  );
}
