import { Bookmark } from "lucide-react";
import { PostCard } from "../components/PostCard";
import type { CurrentPage, Post } from "../types/parabloo";

interface SavedPageProps {
  savedPosts: Post[];
  onOpenPost: (id: number) => void;
  likedIds: number[];
  savedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

export function SavedPage({ savedPosts, onOpenPost, likedIds, savedIds, onToggleSave, onToggleLike, setCurrentPage }: SavedPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="mb-8">
        <p className="text-sm text-emerald-300">Saved</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Your saved ideas and analysis.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-400">
          Keep the posts you want to return to later in one place.
        </p>
      </div>

      {savedPosts.length > 0 ? (
        <div className="space-y-4">
          {savedPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onOpenPost={onOpenPost}
              isSaved={savedIds.includes(post.id)}
              isLiked={likedIds.includes(post.id)}
              onToggleSave={onToggleSave}
              onToggleLike={onToggleLike}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[32px] border border-dashed border-white/10 bg-white/[0.03] p-12 text-center">
          <Bookmark className="mx-auto h-10 w-10 text-neutral-500" />
          <h2 className="mt-4 text-xl font-semibold text-white">Nothing saved yet.</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Save posts from the feed so you can come back to the best ideas later.
          </p>
          <button
            onClick={() => setCurrentPage("feed")}
            className="mt-6 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950"
          >
            Explore posts
          </button>
        </div>
      )}
    </div>
  );
}
