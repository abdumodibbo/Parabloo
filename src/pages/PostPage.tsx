import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Bookmark, BookmarkCheck, Heart, PenSquare, Trash2 } from "lucide-react";
import { FollowButton } from "../components/FollowButton";
import { ShareButton } from "../components/ShareButton";
import { currentUser } from "../data/parablooData";
import { splitParagraphs } from "../utils/text";
import type { Comment, Post } from "../types/parabloo";
import { getAuthorPath, getBackLabel, getBackPath, getEditPostPath, getPostPath, getPostRouteState, getTopicPath } from "../utils/routes";

interface PostPageProps {
  post: Post | null;
  relatedPosts: Post[];
  comments: Comment[];
  savedIds: number[];
  likedIds: number[];
  isOwnedByCurrentUser: boolean;
  isFollowingAuthor: boolean;
  isFollowingTopic: boolean;
  deleteFallbackPath?: string;
  onAddComment: (postId: number, body: string) => void;
  onToggleAuthorFollow: (username: string) => void;
  onToggleTopicFollow: (topic: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  onDeletePost: (id: number, fallbackPath?: string) => void;
}

export function PostPage({
  post,
  relatedPosts,
  comments,
  savedIds,
  likedIds,
  isOwnedByCurrentUser,
  isFollowingAuthor,
  isFollowingTopic,
  deleteFallbackPath = "/profile",
  onAddComment,
  onToggleAuthorFollow,
  onToggleTopicFollow,
  onToggleSave,
  onToggleLike,
  onDeletePost,
}: PostPageProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [commentBody, setCommentBody] = useState("");

  if (!post) return null;

  const backPath = getBackPath(location.state);
  const backLabel = getBackLabel(backPath);
  const canSubmitComment = commentBody.trim() !== "";

  const handleAddComment = () => {
    if (!canSubmitComment) {
      return;
    }

    onAddComment(post.id, commentBody);
    setCommentBody("");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_320px]">
        <article className="rounded-[32px] border border-white/10 bg-neutral-900 p-8 lg:p-10">
          <div className="mb-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
            <Link
              to={getTopicPath(post.topic)}
              className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
            >
              {post.topic}
            </Link>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-500">{post.createdAt}</span>
          </div>

          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-neutral-400">
            <Link to={getAuthorPath(post.username)} className="text-neutral-200 hover:text-white">
              {post.author}
            </Link>
            <Link to={getAuthorPath(post.username)} className="hover:text-white">
              {post.username}
            </Link>
            {!isOwnedByCurrentUser && (
              <FollowButton
                isFollowing={isFollowingAuthor}
                followLabel="Follow author"
                followingLabel="Following author"
                onClick={() => onToggleAuthorFollow(post.username)}
              />
            )}
            <FollowButton
              isFollowing={isFollowingTopic}
              followLabel="Follow topic"
              followingLabel="Following topic"
              onClick={() => onToggleTopicFollow(post.topic)}
            />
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
            <ShareButton postId={post.id} />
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

          <section className="mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-white">Comments</h2>
                <p className="mt-1 text-sm text-neutral-400">
                  {comments.length > 0 ? `${comments.length} conversation${comments.length === 1 ? "" : "s"} on this post` : "Start the conversation on this post."}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
              <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-400">
                <div className="text-neutral-200">{currentUser.name}</div>
                <div>{currentUser.username}</div>
              </div>
              <textarea
                value={commentBody}
                onChange={(event) => setCommentBody(event.target.value)}
                className="mt-4 min-h-[120px] w-full rounded-[24px] border border-white/10 bg-neutral-950 p-4 text-sm leading-7 text-neutral-300 outline-none placeholder:text-neutral-500"
                placeholder="Add your comment or reaction to this post"
              />
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-sm text-neutral-500">Comments are stored locally in this browser for now.</p>
                <button
                  onClick={handleAddComment}
                  disabled={!canSubmitComment}
                  className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Post comment
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <article key={comment.id} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-400">
                      <div className="text-neutral-200">{comment.author}</div>
                      <div>{comment.username}</div>
                      <div className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-neutral-500">{comment.createdAt}</div>
                    </div>
                    <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-neutral-300">{comment.body}</p>
                  </article>
                ))
              ) : (
                <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center">
                  <div className="text-lg font-medium text-white">No comments yet.</div>
                  <p className="mt-2 text-sm text-neutral-400">Be the first to add a thought on this post.</p>
                </div>
              )}
            </div>
          </section>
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
