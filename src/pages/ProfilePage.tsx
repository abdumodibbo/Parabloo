import { Link, useLocation } from "react-router";
import { PenSquare, Trash2, User } from "lucide-react";
import { currentUser } from "../data/parablooData";
import { StatPill } from "../components/StatPill";
import type { CurrentPage, Post } from "../types/parabloo";
import { getEditPostPath, getPathForPage, getPostPath, getPostRouteState, getRouteFromLocation } from "../utils/routes";

interface ProfilePageProps {
  currentUserPosts: Post[];
  savedCount: number;
  likedCount: number;
  setCurrentPage: (page: CurrentPage) => void;
  onDeletePost: (id: number, fallbackPath?: string) => void;
}

export function ProfilePage({ currentUserPosts, savedCount, likedCount, setCurrentPage, onDeletePost }: ProfilePageProps) {
  const location = useLocation();
  const from = getRouteFromLocation(location);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 text-2xl font-semibold text-emerald-300">
              A
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300">
                <User className="h-3.5 w-3.5" /> {currentUser.role}
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight">{currentUser.name}</h1>
              <div className="mt-1 text-sm text-neutral-400">{currentUser.username}</div>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-300">{currentUser.bio}</p>
            </div>
          </div>

          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            <StatPill label="Posts" value={currentUserPosts.length} />
            <StatPill label="Saved" value={savedCount} />
            <StatPill label="Liked" value={likedCount} />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Published posts</h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to={getPathForPage("dashboard")}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
              >
                Dashboard
              </Link>
              <Link
                to={getPathForPage("preferences")}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
              >
                Preferences
              </Link>
              <button onClick={() => setCurrentPage("create")} className="rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 hover:bg-white/5">
                New post
              </button>
            </div>
          </div>

          {currentUserPosts.length > 0 ? (
            currentUserPosts.map((post) => (
              <article key={post.id} className="rounded-[28px] border border-white/10 bg-neutral-900 p-6">
                <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{post.topic}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={getEditPostPath(post.id)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
                    >
                      <PenSquare className="h-4 w-4" /> Edit
                    </Link>
                    <button
                      onClick={() => onDeletePost(post.id, "/profile")}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
                    >
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>
                <Link
                  to={getPostPath(post.id)}
                  state={getPostRouteState(from)}
                  className="text-left text-xl font-semibold tracking-tight text-white hover:text-emerald-200"
                >
                  {post.title}
                </Link>
                <p className="mt-3 text-sm leading-6 text-neutral-400">{post.preview}</p>
              </article>
            ))
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
              <div className="text-lg font-medium text-white">No posts yet.</div>
              <p className="mt-2 text-sm text-neutral-400">When you publish on Parabloo, your work appears here.</p>
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Creator dashboard</div>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              See post totals, likes received, comments received, and quick publishing actions in one place.
            </p>
            <Link
              to={getPathForPage("dashboard")}
              className="mt-4 inline-flex rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
            >
              Open dashboard
            </Link>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Discovery preferences</div>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Update your interests to change what appears in Home recommendations and your Explore For You view.
            </p>
            <Link
              to={getPathForPage("preferences")}
              className="mt-4 inline-flex rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:bg-white/5"
            >
              Open preferences
            </Link>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Profile focus</div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-400">
              <li>Macro and Nigeria-focused analysis</li>
              <li>Early-stage creator building a finance voice</li>
              <li>Interested in structure over fast takes</li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="text-sm font-medium text-emerald-200">Creator advantage</div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Parabloo helps early finance writers publish more credibly before they already have a large audience somewhere else.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
