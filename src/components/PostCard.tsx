import { Link, useLocation } from "react-router";
import { Bookmark, BookmarkCheck, Heart } from "lucide-react";
import { ShareButton } from "./ShareButton";
import type { Post } from "../types/parabloo";
import { getAuthorPath, getPostPath, getPostRouteState, getRouteFromLocation, getTopicPath } from "../utils/routes";

interface PostCardProps {
  post: Post;
  isSaved: boolean;
  isLiked: boolean;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

export function PostCard({ post, isSaved, isLiked, onToggleSave, onToggleLike }: PostCardProps) {
  const location = useLocation();
  const from = getRouteFromLocation(location);

  return (
    <article className="rounded-[28px] border border-white/10 bg-neutral-900 p-6 transition hover:border-emerald-500/20">
      <div className="mb-4 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
        <Link
          to={getTopicPath(post.topic)}
          className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
        >
          {post.topic}
        </Link>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-500">{post.createdAt}</span>
      </div>
      <Link
        to={getPostPath(post.id)}
        state={getPostRouteState(from)}
        className="text-left text-xl font-semibold leading-7 tracking-tight text-white hover:text-emerald-200"
      >
        {post.title}
      </Link>
      <p className="mt-3 text-sm leading-6 text-neutral-400">{post.preview}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-neutral-400">
        <div className="mr-2">
          <Link to={getAuthorPath(post.username)} className="text-neutral-200 hover:text-white">
            {post.author}
          </Link>
          <div>
            <Link to={getAuthorPath(post.username)} className="hover:text-white">
              {post.username}
            </Link>
          </div>
        </div>
        <button
          onClick={() => onToggleSave(post.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 transition hover:bg-white/5"
        >
          {isSaved ? <BookmarkCheck className="h-4 w-4 text-emerald-300" /> : <Bookmark className="h-4 w-4" />} Save
        </button>
        <button
          onClick={() => onToggleLike(post.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 transition hover:bg-white/5"
        >
          <Heart className={`h-4 w-4 ${isLiked ? "fill-emerald-300 text-emerald-300" : ""}`} /> {post.reactions}
        </button>
        <ShareButton postId={post.id} />
      </div>
    </article>
  );
}
