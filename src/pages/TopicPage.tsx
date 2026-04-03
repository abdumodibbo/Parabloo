import { Link } from "react-router";
import { FollowButton } from "../components/FollowButton";
import { topicDefinitions, type TopicDefinition } from "../data/topicMetadata";
import { PostCard } from "../components/PostCard";
import type { Post } from "../types/parabloo";
import { getPathForPage, getTopicPath } from "../utils/routes";

interface TopicPageProps {
  topicDefinition: TopicDefinition;
  posts: Post[];
  isFollowingTopic: boolean;
  savedIds: number[];
  likedIds: number[];
  onToggleTopicFollow: (topic: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

export function TopicPage({
  topicDefinition,
  posts,
  isFollowingTopic,
  savedIds,
  likedIds,
  onToggleTopicFollow,
  onToggleSave,
  onToggleLike,
}: TopicPageProps) {
  const relatedTopics = topicDefinitions.filter((topic) => topic.slug !== topicDefinition.slug);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 lg:p-10">
        <div className="max-w-3xl">
          <p className="text-sm text-emerald-300">Topic</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{topicDefinition.name}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base">
            {topicDefinition.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-emerald-200">
            {posts.length} related post{posts.length === 1 ? "" : "s"}
          </div>
          <FollowButton
            isFollowing={isFollowingTopic}
            followLabel="Follow topic"
            followingLabel="Following topic"
            onClick={() => onToggleTopicFollow(topicDefinition.name)}
          />
          <Link
            to={getPathForPage("feed")}
            className="rounded-2xl border border-white/10 px-4 py-3 text-neutral-200 transition hover:border-white/20 hover:bg-white/5"
          >
            Explore all topics
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isSaved={savedIds.includes(post.id)}
                isLiked={likedIds.includes(post.id)}
                onToggleSave={onToggleSave}
                onToggleLike={onToggleLike}
              />
            ))
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
              <div className="text-lg font-medium text-white">No posts in this topic yet.</div>
              <p className="mt-2 text-sm text-neutral-400">
                Check back soon or explore another part of Parabloo.
              </p>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Discover more topics</div>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedTopics.map((topic) => (
                <Link
                  key={topic.slug}
                  to={getTopicPath(topic.slug)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
                >
                  {topic.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="text-sm font-medium text-emerald-200">Why this page helps</div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Topic pages keep related thinking together so you can go deeper on one finance theme without losing the broader Parabloo flow.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
