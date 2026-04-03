import { Heart, MessageSquare, PenSquare, Settings2, User } from "lucide-react";
import { Link, useLocation } from "react-router";
import { currentUser } from "../data/parablooData";
import { StatPill } from "../components/StatPill";
import type { Post } from "../types/parabloo";
import { getEditPostPath, getPathForPage, getPostPath, getPostRouteState, getRouteFromLocation } from "../utils/routes";

interface DashboardPageProps {
  currentUserPosts: Post[];
  savedCount: number;
  totalLikesReceived: number;
  totalCommentsReceived: number;
  commentsCountByPost: Record<number, number>;
}

export function DashboardPage({
  currentUserPosts,
  savedCount,
  totalLikesReceived,
  totalCommentsReceived,
  commentsCountByPost,
}: DashboardPageProps) {
  const location = useLocation();
  const from = getRouteFromLocation(location);
  const recentPosts = currentUserPosts.slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-emerald-300">Creator dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Track how your Parabloo publishing is taking shape.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-300">
              See your core stats, jump back into writing, and keep your profile and discovery preferences up to date.
            </p>
            <div className="mt-4 text-sm text-neutral-400">
              {currentUser.name} · {currentUser.username}
            </div>
          </div>

          <div className="grid w-full max-w-3xl grid-cols-2 gap-3 lg:grid-cols-4">
            <StatPill label="Posts" value={currentUserPosts.length} />
            <StatPill label="Saved" value={savedCount} />
            <StatPill label="Likes" value={totalLikesReceived} />
            <StatPill label="Comments" value={totalCommentsReceived} />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Recent posts</h2>
              <p className="mt-1 text-sm text-neutral-400">Your newest published ideas, with quick access back into editing.</p>
            </div>
            <Link
              to={getPathForPage("create")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
            >
              <PenSquare className="h-4 w-4" /> New post
            </Link>
          </div>

          {recentPosts.length > 0 ? (
            recentPosts.map((post) => (
              <article key={post.id} className="rounded-[28px] border border-white/10 bg-neutral-900 p-6">
                <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{post.topic}</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-500">{post.createdAt}</span>
                  </div>
                  <Link
                    to={getEditPostPath(post.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
                  >
                    <PenSquare className="h-4 w-4" /> Edit
                  </Link>
                </div>

                <Link
                  to={getPostPath(post.id)}
                  state={getPostRouteState(from)}
                  className="text-left text-xl font-semibold tracking-tight text-white hover:text-emerald-200"
                >
                  {post.title}
                </Link>
                <p className="mt-3 text-sm leading-6 text-neutral-400">{post.preview}</p>

                <div className="mt-5 flex flex-wrap gap-3 text-sm text-neutral-400">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2">
                    <Heart className="h-4 w-4" /> {post.reactions} likes
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2">
                    <MessageSquare className="h-4 w-4" /> {commentsCountByPost[post.id] ?? 0} comments
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
              <div className="text-lg font-medium text-white">No posts yet.</div>
              <p className="mt-2 text-sm text-neutral-400">Publish your first finance post to start building dashboard activity.</p>
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Quick actions</div>
            <div className="mt-4 space-y-3">
              <Link
                to={getPathForPage("create")}
                className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm text-neutral-200 transition hover:bg-white/5"
              >
                <span className="inline-flex items-center gap-2">
                  <PenSquare className="h-4 w-4" /> Create a new post
                </span>
                <span className="text-neutral-500">Open</span>
              </Link>
              <Link
                to={getPathForPage("profile")}
                className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm text-neutral-200 transition hover:bg-white/5"
              >
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4" /> Open profile
                </span>
                <span className="text-neutral-500">Open</span>
              </Link>
              <Link
                to={getPathForPage("preferences")}
                className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm text-neutral-200 transition hover:bg-white/5"
              >
                <span className="inline-flex items-center gap-2">
                  <Settings2 className="h-4 w-4" /> Open preferences
                </span>
                <span className="text-neutral-500">Open</span>
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">What these stats mean</div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-400">
              <li>Posts tracks how many published pieces you currently have on Parabloo.</li>
              <li>Saved shows how many posts you have bookmarked for your own reading list.</li>
              <li>Likes and comments total the engagement received across your own posts.</li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="text-sm font-medium text-emerald-200">Creator pulse</div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Your dashboard updates from the same local Parabloo state as the rest of the app, so new posts, comments, and likes show up here immediately.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
