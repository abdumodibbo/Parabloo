import { Link } from "react-router";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Flame, MessageSquare, Search, Sparkles } from "lucide-react";
import { topics } from "../data/parablooData";
import { PostCard } from "../components/PostCard";
import type { CurrentPage, Post } from "../types/parabloo";
import { getFollowingPosts, getPreferredTopicWeights, getTrendingPosts, sortPostsFollowing, sortPostsForYou } from "../utils/discovery";
import { getSearchPath, getTopicPath } from "../utils/routes";

interface FeedPageProps {
  posts: Post[];
  selectedInterests: string[];
  followedTopics: string[];
  followedAuthors: string[];
  commentsCountByPost: Record<number, number>;
  savedIds: number[];
  likedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

type FeedView = "for-you" | "following" | "all-posts";

export function FeedPage({
  posts,
  selectedInterests,
  followedTopics,
  followedAuthors,
  commentsCountByPost,
  savedIds,
  likedIds,
  onToggleSave,
  onToggleLike,
  setCurrentPage,
}: FeedPageProps) {
  const navigate = useNavigate();
  const [feedView, setFeedView] = useState<FeedView>("for-you");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const preferredTopicWeights = useMemo(
    () => getPreferredTopicWeights(selectedInterests),
    [selectedInterests]
  );

  const filteredPosts = useMemo(() => {
    const matchingPosts = posts.filter((post) => {
      const topicMatch = selectedTopic === "All" || post.topic === selectedTopic;
      return topicMatch;
    });

    if (feedView === "for-you") {
      return sortPostsForYou(matchingPosts, selectedInterests);
    }

    if (feedView === "following") {
      return sortPostsFollowing(matchingPosts, followedTopics, followedAuthors);
    }

    return matchingPosts;
  }, [feedView, followedAuthors, followedTopics, posts, selectedInterests, selectedTopic]);

  const matchingTopicNames = Array.from(preferredTopicWeights.entries())
    .sort((left, right) => right[1] - left[1])
    .map(([topic]) => topic);
  const followingMatches = getFollowingPosts(posts, followedTopics, followedAuthors);
  const trendingPosts = useMemo(() => getTrendingPosts(posts, commentsCountByPost), [commentsCountByPost, posts]);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(getSearchPath({ q: searchQuery }));
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Explore</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Finance ideas worth spending time on.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-400">
            Browse insights, breakdowns, data notes, and research from emerging finance thinkers.
          </p>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 lg:min-w-[340px]"
        >
          <Search className="h-4 w-4 text-neutral-400" />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search posts, authors, or topics"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-neutral-500"
          />
          <button type="submit" className="rounded-xl bg-white px-3 py-2 text-xs font-medium text-neutral-950">
            Search
          </button>
        </form>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
        <Link
          to={getSearchPath()}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-neutral-200 transition hover:border-white/20 hover:bg-white/10"
        >
          Open full search
        </Link>
        <span className="text-neutral-500">Search keeps query and filters in the URL for refreshable links.</span>
      </div>

      {trendingPosts.length > 0 && (
        <div className="mb-6 rounded-[32px] border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-sm text-emerald-300">
                <Flame className="h-4 w-4" /> Trending
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Locally trending finance posts.</h2>
            </div>
            <p className="hidden max-w-xl text-sm leading-6 text-neutral-400 md:block">
              Trending uses a simple local signal based on likes, comments, and recency across the current posts data.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {trendingPosts.map((post) => (
              <Link
                key={post.id}
                to={`/post/${post.id}`}
                className="rounded-[28px] border border-white/10 bg-neutral-900 p-5 transition hover:border-emerald-500/20"
              >
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.topic}</span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-500">{post.createdAt}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-white">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-400">{post.preview}</p>
                <div className="mt-5 flex flex-wrap gap-3 text-sm text-neutral-400">
                  <div className="rounded-xl border border-white/10 px-3 py-2">{post.reactions} likes</div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2">
                    <MessageSquare className="h-4 w-4" /> {commentsCountByPost[post.id] ?? 0} comments
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-sm font-medium text-white">Choose your discovery view</div>
          <p className="mt-1 text-sm text-neutral-400">
            {selectedInterests.length > 0
              ? `For You ranks posts higher when they match ${selectedInterests.join(", ")}.`
              : "Select onboarding interests to personalize the For You ranking."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {[
            { key: "for-you" as const, label: "For You" },
            { key: "following" as const, label: "Following" },
            { key: "all-posts" as const, label: "All Posts" },
          ].map((view) => (
            <button
              key={view.key}
              onClick={() => setFeedView(view.key)}
              className={`rounded-2xl px-4 py-2.5 text-sm transition ${
                feedView === view.key
                  ? "bg-emerald-400 text-neutral-950"
                  : "border border-white/10 bg-white/5 text-neutral-200 hover:border-white/20 hover:bg-white/10"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      {feedView === "following" && (
        <div className="mb-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <div className="text-sm font-medium text-white">Followed authors</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {followedAuthors.length > 0 ? (
                followedAuthors.map((author) => (
                  <div key={author} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-100">
                    {author}
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-neutral-300">
                  Follow authors from post pages to tune this view.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <div className="text-sm font-medium text-white">Followed topics</div>
            <div className="mt-3 flex flex-wrap gap-3">
              {followedTopics.length > 0 ? (
                followedTopics.map((topic) => (
                  <Link
                    key={topic}
                    to={getTopicPath(topic)}
                    className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-100 transition hover:opacity-90"
                  >
                    {topic}
                  </Link>
                ))
              ) : (
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-neutral-300">
                  Follow topics from topic and post pages to tune this view.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {feedView === "for-you" && (
        <div className="mb-6">
          <div className="mb-3 text-sm text-emerald-300">Matched from your interests</div>
          <div className="flex flex-wrap gap-3">
            {matchingTopicNames.length > 0 ? (
              matchingTopicNames.map((topic) => (
                <Link
                  key={topic}
                  to={getTopicPath(topic)}
                  className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-100 transition hover:opacity-90"
                >
                  {topic}
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-neutral-300">
                Add interests in onboarding to personalize this view.
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mb-6">
        <div className="mb-3 text-sm text-emerald-300">Open a topic page</div>
        <div className="flex flex-wrap gap-3">
          {topics.map((topic) => (
            <Link
              key={topic}
              to={getTopicPath(topic)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-neutral-200 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
            >
              {topic}
            </Link>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {["All", ...topics].map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`rounded-2xl px-4 py-2.5 text-sm transition ${
              selectedTopic === topic
                ? "bg-emerald-400 text-neutral-950"
                : "border border-white/10 bg-white/5 text-neutral-200 hover:border-white/20 hover:bg-white/10"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              isSaved={savedIds.includes(post.id)}
              isLiked={likedIds.includes(post.id)}
              onToggleSave={onToggleSave}
              onToggleLike={onToggleLike}
            />
          ))}

          {filteredPosts.length === 0 && (
            <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
              <div className="text-lg font-medium text-white">No posts match this view yet.</div>
              <p className="mt-2 text-sm text-neutral-400">
                {feedView === "for-you"
                  ? "Try another topic filter, open search, or adjust your onboarding interests."
                  : feedView === "following"
                    ? "Follow some authors or topics, try another topic filter, or open search."
                  : "Try another topic or open the full search page."}
              </p>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          {feedView === "following" && (
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-medium text-white">Following signal</div>
              <p className="mt-3 text-sm leading-6 text-neutral-400">
                {followingMatches.length > 0
                  ? `${followingMatches.length} posts currently match the authors and topics you follow.`
                  : "You are not following any authors or topics yet."}
              </p>
            </div>
          )}
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Your discovery signal</div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-400">
              {selectedInterests.length > 0 ? (
                selectedInterests.map((interest) => <li key={interest}>{interest}</li>)
              ) : (
                <li>Choose interests in onboarding to personalize your feed.</li>
              )}
            </ul>
          </div>

          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-200">
              <Sparkles className="h-4 w-4" /> Quest
            </div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Use Quest to sharpen your thesis, test assumptions, and structure ideas before you publish.
            </p>
            <button
              onClick={() => setCurrentPage("create")}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2 text-sm font-medium text-white"
            >
              Open create page <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
