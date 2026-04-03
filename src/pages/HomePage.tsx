import { Link } from "react-router";
import { currentUser, topics, questActions } from "../data/parablooData";
import { PostCard } from "../components/PostCard";
import type { CurrentPage, Post } from "../types/parabloo";
import { getFeaturedPosts, getMatchingPosts, sortPostsForYou } from "../utils/discovery";
import { getTopicPath } from "../utils/routes";

interface HomePageProps {
  posts: Post[];
  selectedInterests: string[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  savedIds: number[];
  likedIds: number[];
  setCurrentPage: (page: CurrentPage) => void;
}

export function HomePage({
  posts,
  selectedInterests,
  onToggleSave,
  onToggleLike,
  savedIds,
  likedIds,
  setCurrentPage,
}: HomePageProps) {
  const featured = getFeaturedPosts(posts, currentUser.username);
  const personalizedPosts = sortPostsForYou(getMatchingPosts(posts, selectedInterests), selectedInterests).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_28%),radial-gradient(circle_at_left,rgba(255,255,255,0.06),transparent_22%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              For emerging finance thinkers
            </div>
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Turn rough finance ideas into strong, structured content.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-neutral-300 sm:text-lg">
              Parabloo is built for people who want to think seriously about finance, publish more clearly, and be discovered by readers who actually care about markets, business, policy, and economic ideas.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage("create")}
                className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
              >
                Start Writing
              </button>
              <button
                onClick={() => setCurrentPage("feed")}
                className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/5"
              >
                Explore Insights
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-neutral-300">
              {[
                "Finance-first discovery",
                "Structured publishing",
                "Thoughtful analysis",
                "Powered by Quest",
              ].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/20 backdrop-blur">
              <div className="rounded-[24px] border border-white/10 bg-neutral-900 p-4">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-sm font-medium text-neutral-200">Quest in the writing flow</div>
                    <div className="text-xs text-neutral-400">Finance-specific reasoning support</div>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">Quest active</span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-neutral-950 p-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">Draft idea</div>
                    <div className="mt-2 text-sm text-neutral-200">
                      Why is the naira still weakening despite policy changes?
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">Quest prompt</div>
                      <div className="mt-2 text-sm font-medium text-white">Sharpen the thesis</div>
                      <p className="mt-2 text-sm leading-6 text-neutral-300">
                        Are you arguing that policy is failing, that structural pressure is stronger, or that expectations have not changed yet?
                      </p>
                    </div>
                    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-emerald-300/80">Suggested angle</div>
                      <div className="mt-2 text-sm font-medium text-white">
                        Policy changes may not stabilize a currency quickly when confidence, inflation, and FX demand remain under pressure.
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 text-xs uppercase tracking-[0.2em] text-neutral-500">Quest actions</div>
                    <div className="flex flex-wrap gap-2">
                      {Object.values(questActions).map((action) => (
                        <button
                          key={action.label}
                          className="rounded-xl border border-white/10 px-3 py-2 text-sm text-neutral-200 transition hover:border-white/20 hover:bg-white/5"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm text-emerald-300">Topics</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Follow the finance conversations that matter.
            </h2>
          </div>
          <p className="hidden max-w-xl text-sm leading-6 text-neutral-400 md:block">
            Explore structured thinking across markets, business, policy, investing, macro trends, and personal finance.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {topics.map((topic) => (
            <Link
              key={topic}
              to={getTopicPath(topic)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
            >
              {topic}
            </Link>
          ))}
        </div>
      </section>

      {selectedInterests.length > 0 && personalizedPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm text-emerald-300">For you</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Personalized from your interests.
              </h2>
            </div>
            <div className="hidden max-w-xl text-sm leading-6 text-neutral-400 md:block">
              Based on {selectedInterests.join(", ")}, these posts surface topics you said you want more of.
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-3">
            {selectedInterests.map((interest) => (
              <span key={interest} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-100">
                {interest}
              </span>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {personalizedPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isSaved={savedIds.includes(post.id)}
                isLiked={likedIds.includes(post.id)}
                onToggleSave={onToggleSave}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        </section>
      )}

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm text-emerald-300">Featured posts</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              What thoughtful finance content looks like.
            </h2>
          </div>
          <p className="hidden max-w-xl text-sm leading-6 text-neutral-400 md:block">
            Featured posts blend engagement, recency, and standout creator work from the current local feed.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {featured.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                isSaved={savedIds.includes(post.id)}
                isLiked={likedIds.includes(post.id)}
                onToggleSave={onToggleSave}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[32px] border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-white/5 to-transparent p-8 sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-sm text-emerald-300">Why publish on Parabloo?</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Build your finance voice before you already have a big audience.
            </h2>
            <p className="mt-5 text-base leading-7 text-neutral-300">
              Parabloo gives emerging finance creators a cleaner place to develop, structure, and publish ideas that deserve more than a scattered timeline or empty personal blog.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage("onboarding")}
                className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
              >
                Join early access
              </button>
              <button
                onClick={() => setCurrentPage("profile")}
                className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/5"
              >
                View creator profile
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
