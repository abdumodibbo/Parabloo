import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Search } from "lucide-react";
import { PostCard } from "../components/PostCard";
import { contentTypes, topics } from "../data/parablooData";
import type { Post } from "../types/parabloo";
import { getSearchPath, getTopicPath } from "../utils/routes";
import { getValidContentTypeFilter, getValidTopicFilter, searchPosts } from "../utils/search";

interface SearchPageProps {
  posts: Post[];
  savedIds: number[];
  likedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

export function SearchPage({ posts, savedIds, likedIds, onToggleSave, onToggleLike }: SearchPageProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const topicFilter = getValidTopicFilter(searchParams.get("topic"));
  const contentTypeFilter = getValidContentTypeFilter(searchParams.get("type"));
  const [draftQuery, setDraftQuery] = useState(urlQuery);

  useEffect(() => {
    setDraftQuery(urlQuery);
  }, [urlQuery]);

  const results = useMemo(
    () =>
      searchPosts(posts, {
        query: urlQuery,
        topic: topicFilter,
        type: contentTypeFilter,
      }),
    [contentTypeFilter, posts, topicFilter, urlQuery]
  );

  const updateSearch = (nextQuery: string, nextTopic: string, nextType: string, replace = true) => {
    navigate(
      getSearchPath({
        q: nextQuery,
        topic: nextTopic,
        type: nextType,
      }),
      { replace }
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateSearch(draftQuery, topicFilter, contentTypeFilter, false);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Search</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Find finance posts with a shareable search route.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-400">
            Search by title, preview, author, or topic, then narrow the results with topic and content type filters.
          </p>
        </div>
        <Link
          to="/explore"
          className="inline-flex items-center rounded-2xl border border-white/10 px-4 py-2.5 text-sm text-neutral-200 transition hover:border-white/20 hover:bg-white/5"
        >
          Back to Explore
        </Link>
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="space-y-6">
          <form onSubmit={handleSubmit} className="rounded-[32px] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <Search className="h-4 w-4 text-neutral-400" />
                <input
                  value={draftQuery}
                  onChange={(event) => setDraftQuery(event.target.value)}
                  placeholder="Search title, preview, author, or topic"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-neutral-500"
                />
              </div>
              <button
                type="submit"
                className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
              >
                Search posts
              </button>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <select
                value={topicFilter}
                onChange={(event) => updateSearch(draftQuery, event.target.value, contentTypeFilter)}
                className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 text-sm text-neutral-200 outline-none"
              >
                <option value="All">All topics</option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>

              <select
                value={contentTypeFilter}
                onChange={(event) => updateSearch(draftQuery, topicFilter, event.target.value)}
                className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 text-sm text-neutral-200 outline-none"
              >
                <option value="All">All content types</option>
                {contentTypes.map((contentType) => (
                  <option key={contentType} value={contentType}>
                    {contentType}
                  </option>
                ))}
              </select>
            </div>
          </form>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-sm font-medium text-white">
                  {results.length} result{results.length === 1 ? "" : "s"}
                </div>
                <p className="mt-1 text-sm text-neutral-400">
                  {urlQuery.trim() !== ""
                    ? `Showing matches for "${urlQuery.trim()}" with your current filters.`
                    : "Showing posts that match your current filters."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-neutral-300">
                  Topic: {topicFilter === "All" ? "All topics" : topicFilter}
                </span>
                <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-neutral-300">
                  Type: {contentTypeFilter === "All" ? "All content types" : contentTypeFilter}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {results.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isSaved={savedIds.includes(post.id)}
                isLiked={likedIds.includes(post.id)}
                onToggleSave={onToggleSave}
                onToggleLike={onToggleLike}
              />
            ))}

            {results.length === 0 && (
              <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
                <div className="text-lg font-medium text-white">No posts matched this search yet.</div>
                <p className="mt-2 text-sm text-neutral-400">
                  Try a different query, widen the topic filter, or switch the content type filter.
                </p>
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Search tips</div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-400">
              <li>Search works across post titles, previews, author names, and topics.</li>
              <li>Use topic and content type filters to narrow broad finance terms quickly.</li>
              <li>The URL updates with your search so you can refresh or share the same view.</li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Browse topics directly</div>
            <div className="mt-4 flex flex-wrap gap-3">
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
        </aside>
      </div>
    </div>
  );
}
