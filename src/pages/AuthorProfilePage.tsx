import { Link } from "react-router";
import { currentUser } from "../data/parablooData";
import { FollowButton } from "../components/FollowButton";
import { PostCard } from "../components/PostCard";
import { StatPill } from "../components/StatPill";
import type { Post } from "../types/parabloo";
import { getPathForPage, getTopicPath } from "../utils/routes";

interface AuthorProfilePageProps {
  authorName: string;
  authorUsername: string;
  authorPosts: Post[];
  savedIds: number[];
  likedIds: number[];
  isCurrentUser: boolean;
  isFollowingAuthor: boolean;
  onToggleAuthorFollow: (username: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

export function AuthorProfilePage({
  authorName,
  authorUsername,
  authorPosts,
  savedIds,
  likedIds,
  isCurrentUser,
  isFollowingAuthor,
  onToggleAuthorFollow,
  onToggleSave,
  onToggleLike,
}: AuthorProfilePageProps) {
  const topicSet = Array.from(new Set(authorPosts.map((post) => post.topic)));
  const totalReactions = authorPosts.reduce((sum, post) => sum + post.reactions, 0);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 text-2xl font-semibold text-emerald-300">
              {authorName.charAt(0)}
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300">
                {isCurrentUser ? currentUser.role : "Parabloo author"}
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight">{authorName}</h1>
              <div className="mt-1 text-sm text-neutral-400">{authorUsername}</div>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-300">
                {isCurrentUser
                  ? currentUser.bio
                  : `Writes on ${topicSet.join(", ") || "finance topics"} and contributes structured ideas to the Parabloo feed.`}
              </p>
            </div>
          </div>

          <div className="flex w-full max-w-md flex-col gap-4">
            <div className="grid grid-cols-3 gap-3">
              <StatPill label="Posts" value={authorPosts.length} />
              <StatPill label="Topics" value={topicSet.length} />
              <StatPill label="Reactions" value={totalReactions} />
            </div>
            <div className="flex flex-wrap gap-3">
              {isCurrentUser && (
                <Link
                  to={getPathForPage("profile")}
                  className="rounded-2xl border border-white/10 px-4 py-2.5 text-sm font-medium text-neutral-200 transition hover:bg-white/5"
                >
                  Open your profile
                </Link>
              )}
              <FollowButton
                isFollowing={isFollowingAuthor}
                followLabel={isCurrentUser ? "Follow public profile" : "Follow author"}
                followingLabel={isCurrentUser ? "Following public profile" : "Following author"}
                onClick={() => onToggleAuthorFollow(authorUsername)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Published posts</h2>
            <div className="text-sm text-neutral-400">Recent ideas from this author</div>
          </div>

          {authorPosts.length > 0 ? (
            authorPosts.map((post) => (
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
              <div className="text-lg font-medium text-white">No posts yet.</div>
              <p className="mt-2 text-sm text-neutral-400">This author has not published on Parabloo yet.</p>
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Active topics</div>
            <div className="mt-4 flex flex-wrap gap-3">
              {topicSet.map((topic) => (
                <Link
                  key={topic}
                  to={getTopicPath(topic)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
                >
                  {topic}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="text-sm font-medium text-emerald-200">Discovery tip</div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Following this author boosts their posts in Explore so you can keep up with the ideas you want more of.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
