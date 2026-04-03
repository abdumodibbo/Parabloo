import { Link, useLocation, useNavigate } from "react-router";
import { Bookmark, BookmarkCheck, Heart, PenSquare, Trash2 } from "lucide-react";
import { splitParagraphs } from "../utils/text";
import type { Post } from "../types/parabloo";
import { getBackLabel, getBackPath, getEditPostPath, getPostPath, getPostRouteState } from "../utils/routes";

interface PostPageProps {
  post: Post | null;
  relatedPosts: Post[];
  savedIds: number[];
  likedIds: number[];
  isOwnedByCurrentUser: boolean;
  deleteFallbackPath?: string;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  onDeletePost: (id: number, fallbackPath?: string) => void;
}

export function PostPage({
  post,
  relatedPosts,
  savedIds,
  likedIds,
  isOwnedByCurrentUser,
  deleteFallbackPath = "/profile",
  onToggleSave,
  onToggleLike,
  onDeletePost,
}: PostPageProps) {
  const location = useLocation();
  const navigate = useNavigate();

  if (!post) return null;

  const backPath = getBackPath(location.state);
  const backLabel = getBackLabel(backPath);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_320px]">
        <article className="rounded-[32px] border border-white/10 bg-neutral-900 p-8 lg:p-10">
          <div className="mb-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{post.topic}</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-500">{post.createdAt}</span>
          </div>

          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-neutral-400">
            <div className="text-neutral-200">{post.author}</div>
            <div>{post.username}</div>
            <button
              onClick={() => onToggleSave(post.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 hover:bg-white/5"
            >
              {savedIds.includes(post.id) ? <BookmarkCheck className="h-4 w-4 text-emerald-300" /> : <Bookmark className="h-4 w-4" />} Save
            </button>
            <button
              onClick={() => onToggleLike(post.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 hover:bg-white/5"
            >
              <Heart className={`h-4 w-4 ${likedIds.includes(post.id) ? "fill-emerald-300 text-emerald-300" : ""}`} /> {post.reactions}
            </button>
            {isOwnedByCurrentUser && (
              <>
                <Link
                  to={getEditPostPath(post.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-neutral-200 hover:bg-white/5"
                >
                  <PenSquare className="h-4 w-4" /> Edit
                </Link>
                <button
                  onClick={() => onDeletePost(post.id, deleteFallbackPath)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-neutral-200 hover:bg-white/5"
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              </>
            )}
          </div>

          <div className="mt-10 space-y-6 text-[15px] leading-8 text-neutral-300">
            {splitParagraphs(post.body).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="text-sm font-medium text-emerald-200">Quest reading angle</div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Ask: what is the core claim here, what assumptions does it rely on, and what evidence would strengthen or weaken it?
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Related posts</div>
            <div className="mt-4 space-y-4">
              {relatedPosts.map((item) => (
                <Link
                  key={item.id}
                  to={getPostPath(item.id)}
                  state={getPostRouteState(backPath)}
                  className="block text-left"
                >
                  <div className="text-xs text-neutral-500">{item.type} · {item.topic}</div>
                  <div className="mt-1 text-sm leading-6 text-neutral-200 hover:text-emerald-200">{item.title}</div>
                </Link>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate(backPath)}
            className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm text-neutral-200 hover:bg-white/5"
          >
            {backLabel}
          </button>
        </aside>
      </div>
    </div>
  );
}
