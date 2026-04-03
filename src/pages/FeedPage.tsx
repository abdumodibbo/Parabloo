import { Link } from "react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { topics } from "../data/parablooData";
import { PostCard } from "../components/PostCard";
import type { CurrentPage, Post } from "../types/parabloo";
import { getTopicPath } from "../utils/routes";

interface FeedPageProps {
  posts: Post[];
  savedIds: number[];
  likedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

export function FeedPage({ posts, savedIds, likedIds, onToggleSave, onToggleLike, setCurrentPage }: FeedPageProps) {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const lower = query.toLowerCase().trim();
    return posts.filter((post) => {
      const topicMatch = selectedTopic === "All" || post.topic === selectedTopic;
      const text = `${post.title} ${post.preview} ${post.author} ${post.topic}`.toLowerCase();
      const queryMatch = lower === "" || text.includes(lower);
      return topicMatch && queryMatch;
    });
  }, [posts, selectedTopic, query]);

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

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 lg:min-w-[340px]">
          <Search className="h-4 w-4 text-neutral-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts, authors, or topics"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-neutral-500"
          />
        </div>
      </div>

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
              <p className="mt-2 text-sm text-neutral-400">Try another topic or change your search.</p>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Why creators use Parabloo</div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-400">
              <li>Finance-focused readers instead of a scattered audience</li>
              <li>Structured content types for stronger posts</li>
              <li>Quest support before publishing</li>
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
