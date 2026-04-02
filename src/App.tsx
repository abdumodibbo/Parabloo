import { type Dispatch, type ReactNode, type SetStateAction, useMemo, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Heart,
  Home,
  PenSquare,
  Search,
  Sparkles,
  User,
  Compass,
  Layers3,
  Check,
} from "lucide-react";

type CurrentPage = "home" | "feed" | "saved" | "profile" | "create" | "post" | "onboarding";
type QuestActionKey = "thesis" | "structure" | "counter" | "evidence" | "missing";

interface CurrentUser {
  name: string;
  username: string;
  bio: string;
  role: string;
}

interface Post {
  id: number;
  type: string;
  topic: string;
  title: string;
  preview: string;
  author: string;
  username: string;
  body: string;
  reactions: number;
  createdAt: string;
}

interface QuestAction {
  label: string;
  title: string;
  text: string;
}

interface StatPillProps {
  label: string;
  value: number | string;
}

interface AppShellProps {
  currentPage: CurrentPage;
  setCurrentPage: (page: CurrentPage) => void;
  children: ReactNode;
}

interface PostCardProps {
  post: Post;
  onOpenPost: (id: number) => void;
  isSaved: boolean;
  isLiked: boolean;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

interface HomePageProps {
  posts: Post[];
  onOpenPost: (id: number) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  savedIds: number[];
  likedIds: number[];
  setCurrentPage: (page: CurrentPage) => void;
}

interface FeedPageProps {
  posts: Post[];
  savedIds: number[];
  likedIds: number[];
  onOpenPost: (id: number) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

interface PostPageProps {
  post: Post | null;
  relatedPosts: Post[];
  savedIds: number[];
  likedIds: number[];
  onOpenPost: (id: number) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

interface SavedPageProps {
  savedPosts: Post[];
  onOpenPost: (id: number) => void;
  likedIds: number[];
  savedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

interface ProfilePageProps {
  currentUserPosts: Post[];
  savedCount: number;
  likedCount: number;
  onOpenPost: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

interface PublishInput {
  title: string;
  type: string;
  topic: string;
  body: string;
}

interface CreatePageProps {
  onPublish: (input: PublishInput) => void;
}

interface OnboardingPageProps {
  selectedInterests: string[];
  setSelectedInterests: Dispatch<SetStateAction<string[]>>;
  setCurrentPage: (page: CurrentPage) => void;
}

const currentUser: CurrentUser = {
  name: "Abdulrahman Modibbo",
  username: "@abdulrahman",
  bio: "Business student, finance learner, and early-stage macro writer interested in markets, policy, and structured finance thinking.",
  role: "Emerging finance thinker",
};

const topics = [
  "Markets",
  "Investing",
  "Economy",
  "Business",
  "Policy",
  "Data",
  "Personal Finance",
  "Crypto",
];

const contentTypes = [
  "Insight",
  "Breakdown",
  "Data Note",
  "Research Note",
  "Journal",
  "Policy Note",
  "Market View",
  "Comparative Analysis",
];

const starterPosts: Post[] = [
  {
    id: 1,
    type: "Insight",
    topic: "Economy",
    title: "Why the Naira’s Weakness Affects More Than Import Prices",
    preview:
      "Currency weakness affects more than import bills. It changes pricing, confidence, and planning across the economy.",
    author: "Abdulrahman Modibbo",
    username: "@abdulrahman",
    body: `When people talk about a weaker naira, the first thing that usually comes up is higher import prices. That is true, but it is only part of the story.

A weaker currency does not just make imported goods more expensive. It also affects business planning, consumer confidence, inflation expectations, and even how investors think about risk.

For businesses, the problem is not only that imported inputs cost more. It is also that pricing becomes harder. A company that depends on imported raw materials may not know whether to raise prices immediately, absorb costs for a while, or delay inventory decisions.

For households, the impact shows up gradually but widely. Food, transport, electronics, school costs, and medicine can all become more expensive, either directly or indirectly.

That is why exchange rate weakness matters so much. It is not just about imports. It touches pricing, planning, inflation, and confidence all at once.`,
    reactions: 42,
    createdAt: "Today",
  },
  {
    id: 2,
    type: "Breakdown",
    topic: "Business",
    title: "What Rising Interest Rates Really Mean for Small Businesses",
    preview:
      "Higher rates do not only affect loans. They shape cash flow, demand, and survival for smaller firms.",
    author: "Amina Yusuf",
    username: "@aminayusuf",
    body: `When interest rates rise, the usual explanation is simple: borrowing becomes more expensive. That is correct, but for small businesses, the effect goes deeper than loan pricing.

The first pressure point is working capital. If a business needs short-term funding to restock inventory or manage cash flow, a higher borrowing cost can squeeze already thin margins.

The second issue is demand. Rising rates are often meant to slow inflation, but they can also slow spending. If consumers become more cautious, small businesses may face weaker sales at the same time their financing costs are rising.

That does not mean rising rates are always bad policy. But the side effects are real, and small businesses often feel them first.`,
    reactions: 31,
    createdAt: "Today",
  },
  {
    id: 3,
    type: "Data Note",
    topic: "Data",
    title: "A Simple Look at Nigeria’s Inflation Trend Over the Last Five Years",
    preview:
      "Persistent inflation changes household behavior, business planning, and the pressure on policymakers.",
    author: "David Eze",
    username: "@davideze",
    body: `Inflation is one of those economic terms people hear all the time, but its real effect becomes clearer when you look at the trend over several years instead of one month at a time.

The key pattern is less about one dramatic jump and more about repeated pressure without enough time for relief.

For households, that means lower real purchasing power and more frequent budgeting changes. For businesses, it means pricing stress and less predictability.

Looking at inflation as a running pressure rather than a monthly headline gives a clearer picture of the challenge.`,
    reactions: 26,
    createdAt: "Yesterday",
  },
  {
    id: 4,
    type: "Research Note",
    topic: "Economy",
    title: "Could Non-Oil Exports Meaningfully Support Nigeria’s Growth?",
    preview:
      "Non-oil exports can matter, but only if competitiveness, policy, and value addition improve together.",
    author: "Zainab Bello",
    username: "@zainabbello",
    body: `Nigeria’s growth story has long been tied closely to oil, but that dependence comes with clear risks. That is why non-oil exports are often presented as part of the solution.

The case is strong in theory. A broader export base can reduce dependence on one major commodity, support job creation, and improve foreign exchange stability.

But potential is not the same as impact. For non-oil exports to matter meaningfully, competitiveness, policy consistency, and value addition all need to improve together.`,
    reactions: 38,
    createdAt: "Yesterday",
  },
  {
    id: 5,
    type: "Journal",
    topic: "Investing",
    title: "What I Learned From Trying to Understand Treasury Bills for the First Time",
    preview:
      "Treasury bills make more sense when you stop memorizing definitions and start asking what role they play.",
    author: "Mariam Sani",
    username: "@mariamsani",
    body: `The first time I tried to understand Treasury bills, the harder part was not the definition. It was understanding why people care about them so much.

Treasury bills sit at the intersection of safety, policy, and opportunity cost.

For cautious investors, they can offer a relatively safer place to hold money. For the government, they are a way to raise short-term funds. And for the market, they influence where capital flows.`,
    reactions: 22,
    createdAt: "2 days ago",
  },
  {
    id: 6,
    type: "Market View",
    topic: "Economy",
    title: "Is Oil Still Nigeria’s Biggest Economic Story, or Is That Changing?",
    preview:
      "Oil still matters enormously, but relying on it as the only lens can hide deeper structural issues.",
    author: "Tunde Afolabi",
    username: "@tundeafolabi",
    body: `Oil still matters enormously to Nigeria, but the more interesting question now is whether it should still dominate the way we think about the economy.

Nigeria today faces questions that go beyond crude prices alone. Inflation, currency stability, productivity, business competitiveness, and non-oil sector resilience deserve more attention.

The future story should not be oil or no oil. It should be whether the economy becomes broad enough that oil matters without overshadowing everything.`,
    reactions: 34,
    createdAt: "2 days ago",
  },
  {
    id: 7,
    type: "Breakdown",
    topic: "Markets",
    title: "Why Banking Stocks Attract Attention During High-Rate Periods",
    preview:
      "High rates can support bank earnings, but they also create pressure through credit risk and weaker borrowers.",
    author: "Chinedu Okoye",
    username: "@chineduokoye",
    body: `High interest rate periods often push investors to look more closely at banking stocks. If lending yields rise faster than funding costs, profitability can improve.

But the story is not automatically positive. Higher rates can slow loan demand, increase borrower stress, and raise credit risk.

The real question is not whether rates are high. It is which banks are strongest when the cycle becomes more demanding.`,
    reactions: 29,
    createdAt: "3 days ago",
  },
  {
    id: 8,
    type: "Policy Note",
    topic: "Policy",
    title: "What a Fuel Subsidy Shift Can Mean for Inflation, Consumers, and Business",
    preview:
      "Subsidy reform is not just fiscal policy. It quickly spreads into transport, inflation, and business margins.",
    author: "Fatima Lawal",
    username: "@fatimalawal",
    body: `A change in fuel subsidy policy is never just a government budget story. It quickly becomes an inflation story, a household story, and a business story too.

Transport costs often rise first, and that increase can spread across the economy because transportation affects food distribution, commuting, logistics, and the movement of goods in general.

That is why the real issue is not only whether subsidy policy changes. It is how the transition is managed.`,
    reactions: 30,
    createdAt: "3 days ago",
  },
  {
    id: 9,
    type: "Journal",
    topic: "Personal Finance",
    title: "Why Most Students Ignore Investing Until It Feels Too Late",
    preview:
      "Many students avoid investing because it feels distant, technical, or unrealistic, not because they do not care.",
    author: "Halima Adamu",
    username: "@halimaadamu",
    body: `A lot of students do not ignore investing because they are careless. Most ignore it because it feels distant, complicated, or unrealistic.

When you are in school, investing can sound like something meant for older people with stable salaries.

The better message is not invest big now. It is start learning now, so future decisions do not begin from zero.`,
    reactions: 18,
    createdAt: "4 days ago",
  },
  {
    id: 10,
    type: "Comparative Analysis",
    topic: "Business",
    title: "Posting a Finance Idea on X vs Writing It Properly: What Changes?",
    preview:
      "Fast posts reward speed. Proper write-ups force ideas to face assumptions, evidence, and stronger standards.",
    author: "Ibrahim Garba",
    username: "@ibrahimgarba",
    body: `A finance idea can sound interesting in a quick post, but the quality of the idea often changes when you force it into a fuller structure.

Fast platforms reward compression. And compression can hide weak reasoning.

A proper write-up forces the idea to face evidence, assumptions, and a clearer standard. That is why structure matters so much in finance writing.`,
    reactions: 27,
    createdAt: "4 days ago",
  },
];

const onboardingInterests = [
  "Macroeconomics",
  "Stocks",
  "Banking",
  "Policy",
  "FX",
  "Crypto",
  "Personal Finance",
  "Nigeria Business",
];

const questActions: Record<QuestActionKey, QuestAction> = {
  thesis: {
    label: "Sharpen my thesis",
    title: "Sharper thesis",
    text: "Policy changes may not stabilize the naira quickly when inflation, confidence weakness, and FX demand remain persistent.",
  },
  structure: {
    label: "Suggest a finance structure",
    title: "Suggested structure",
    text: "Start with the specific policy changes, then explain why markets may still doubt them, and end with the conditions that could improve stability.",
  },
  counter: {
    label: "Test counter-arguments",
    title: "Counter-argument",
    text: "A defender of the policy could argue that adjustment takes time and that immediate stability is not the right test yet.",
  },
  evidence: {
    label: "What evidence should I include?",
    title: "Evidence to add",
    text: "Consider inflation trends, FX demand pressure, confidence signals, recent policy announcements, and a short comparison with past adjustment periods.",
  },
  missing: {
    label: "What am I missing?",
    title: "Missing angle",
    text: "You may need to distinguish between short-term market reaction and medium-term currency stability, because those are not the same thing.",
  },
};

function splitParagraphs(text: string): string[] {
  return text.split(/\n\n+/).filter(Boolean);
}

function makePreview(text: string, maxLength = 145): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength)}...`;
}

function runSmokeTests(): void {
  console.assert(splitParagraphs("one\n\ntwo").length === 2, "splitParagraphs should split on blank lines");
  console.assert(makePreview("short text", 20) === "short text", "makePreview should keep short text unchanged");
  console.assert(makePreview("abcdefghijklmnopqrstuvwxyz", 10).endsWith("..."), "makePreview should truncate long text");
}

runSmokeTests();

function StatPill({ label, value }: StatPillProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="text-xs uppercase tracking-[0.18em] text-neutral-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </div>
  );
}

function AppShell({ currentPage, setCurrentPage, children }: AppShellProps) {
  const navItems: Array<{ key: CurrentPage; label: string; icon: typeof Home }> = [
    { key: "home", label: "Home", icon: Home },
    { key: "feed", label: "Explore", icon: Compass },
    { key: "saved", label: "Saved", icon: Bookmark },
    { key: "profile", label: "Profile", icon: User },
    { key: "create", label: "Create", icon: PenSquare },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <button className="flex items-center gap-3 text-left" onClick={() => setCurrentPage("home")}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-lg font-semibold text-emerald-300">
              P
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">Parabloo</div>
              <div className="text-xs text-neutral-400">Finance ideas, structured</div>
            </div>
          </button>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const active = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentPage(item.key)}
                  className={`rounded-xl px-4 py-2 text-sm transition ${
                    active ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage("onboarding")}
              className="hidden rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:border-white/20 hover:bg-white/5 sm:block"
            >
              Early access
            </button>
            <button
              onClick={() => setCurrentPage("create")}
              className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-medium text-neutral-950 transition hover:opacity-90"
            >
              Start Writing
            </button>
          </div>
        </div>

        <div className="border-t border-white/5 lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentPage(item.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm whitespace-nowrap transition ${
                    active ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}

function PostCard({ post, onOpenPost, isSaved, isLiked, onToggleSave, onToggleLike }: PostCardProps) {
  return (
    <article className="rounded-[28px] border border-white/10 bg-neutral-900 p-6 transition hover:border-emerald-500/20">
      <div className="mb-4 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{post.topic}</span>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-500">{post.createdAt}</span>
      </div>
      <button className="text-left text-xl font-semibold leading-7 tracking-tight text-white hover:text-emerald-200" onClick={() => onOpenPost(post.id)}>
        {post.title}
      </button>
      <p className="mt-3 text-sm leading-6 text-neutral-400">{post.preview}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-neutral-400">
        <div className="mr-2">
          <div className="text-neutral-200">{post.author}</div>
          <div>{post.username}</div>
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
      </div>
    </article>
  );
}

function HomePage({ posts, onOpenPost, onToggleSave, onToggleLike, savedIds, likedIds, setCurrentPage }: HomePageProps) {
  const featured = posts.slice(0, 6);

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
            <button
              key={topic}
              onClick={() => setCurrentPage("feed")}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-white"
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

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
              Read breakdowns, data notes, market views, and finance research from people building their voice through structured thinking.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {featured.map((post) => (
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

function FeedPage({ posts, savedIds, likedIds, onOpenPost, onToggleSave, onToggleLike, setCurrentPage }: FeedPageProps) {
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
              onOpenPost={onOpenPost}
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

function PostPage({ post, relatedPosts, savedIds, likedIds, onOpenPost, onToggleSave, onToggleLike, setCurrentPage }: PostPageProps) {
  if (!post) return null;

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
                <button key={item.id} onClick={() => onOpenPost(item.id)} className="block text-left">
                  <div className="text-xs text-neutral-500">{item.type} · {item.topic}</div>
                  <div className="mt-1 text-sm leading-6 text-neutral-200 hover:text-emerald-200">{item.title}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setCurrentPage("feed")}
            className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm text-neutral-200 hover:bg-white/5"
          >
            Back to feed
          </button>
        </aside>
      </div>
    </div>
  );
}

function SavedPage({ savedPosts, onOpenPost, likedIds, savedIds, onToggleSave, onToggleLike, setCurrentPage }: SavedPageProps) {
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

function ProfilePage({ currentUserPosts, savedCount, likedCount, onOpenPost, setCurrentPage }: ProfilePageProps) {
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
            <button onClick={() => setCurrentPage("create")} className="rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 hover:bg-white/5">
              New post
            </button>
          </div>

          {currentUserPosts.length > 0 ? (
            currentUserPosts.map((post) => (
              <article key={post.id} className="rounded-[28px] border border-white/10 bg-neutral-900 p-6">
                <div className="mb-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{post.type}</span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{post.topic}</span>
                </div>
                <button className="text-left text-xl font-semibold tracking-tight text-white hover:text-emerald-200" onClick={() => onOpenPost(post.id)}>
                  {post.title}
                </button>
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

function CreatePage({ onPublish }: CreatePageProps) {
  const [title, setTitle] = useState("Why is the naira still weakening despite policy changes?");
  const [type, setType] = useState("Research Note");
  const [topic, setTopic] = useState("Economy");
  const [body, setBody] = useState(`Policy changes do not always stabilize a currency quickly. In some cases, structural pressure, inflation expectations, and persistent FX demand can remain stronger than the immediate effect of policy action.

A clearer version of this argument needs to answer three questions. What specific policy changes are being referred to? Why might they be insufficient in the short term? And what evidence shows that confidence has not adjusted yet?

The post should then move from observation to argument by showing what is driving pressure and what conditions could change the outlook.`);
  const [activeQuest, setActiveQuest] = useState<QuestActionKey>("thesis");

  const questResult = questActions[activeQuest];

  const applyQuestSuggestion = () => {
    if (activeQuest === "thesis") {
      setBody(`${questResult.text}\n\n${body}`);
    }
    if (activeQuest === "structure") {
      setBody(`1. Define the policy change\n2. Explain why the market may still be unconvinced\n3. Show the pressure points keeping the naira weak\n4. End with what would change the outlook\n\n${body}`);
    }
    if (activeQuest === "counter") {
      setBody(`${body}\n\nCounter-view: ${questResult.text}`);
    }
    if (activeQuest === "evidence") {
      setBody(`${body}\n\nEvidence to include: ${questResult.text}`);
    }
    if (activeQuest === "missing") {
      setBody(`${body}\n\nMissing angle to address: ${questResult.text}`);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Create</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Turn a rough finance thought into something worth sharing.</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-400">
            Use Quest to sharpen your thesis, test assumptions, and build a cleaner post before you publish.
          </p>
        </div>
        <button
          onClick={() => onPublish({ title, type, topic, body })}
          className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950"
        >
          <PenSquare className="h-4 w-4" /> Publish draft
        </button>
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="rounded-[32px] border border-white/10 bg-neutral-900 p-6 lg:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 outline-none">
              {contentTypes.map((item) => (
                <option key={item} value={item} className="bg-neutral-900">
                  {item}
                </option>
              ))}
            </select>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 outline-none">
              {topics.map((item) => (
                <option key={item} value={item} className="bg-neutral-900">
                  {item}
                </option>
              ))}
            </select>
          </div>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-6 w-full rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 text-2xl font-semibold text-white outline-none placeholder:text-neutral-500"
            placeholder="Write your title"
          />

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-5 min-h-[380px] w-full rounded-[28px] border border-white/10 bg-neutral-950 p-5 text-sm leading-7 text-neutral-300 outline-none placeholder:text-neutral-500"
            placeholder="Start with your rough idea here"
          />
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-200">
              <Sparkles className="h-4 w-4" /> Quest
            </div>
            <div className="mt-4 space-y-3">
              {(Object.entries(questActions) as [QuestActionKey, QuestAction][]).map(([key, action]) => (
                <button
                  key={key}
                  onClick={() => setActiveQuest(key)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeQuest === key
                      ? "border-emerald-300/40 bg-neutral-950 text-white"
                      : "border-white/10 bg-neutral-950/50 text-neutral-100 hover:bg-neutral-950"
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Quest output</div>
            <div className="mt-4 text-xs uppercase tracking-[0.18em] text-neutral-500">{questResult.title}</div>
            <p className="mt-2 text-sm leading-6 text-neutral-300">{questResult.text}</p>
            <button onClick={applyQuestSuggestion} className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-950">
              Apply to draft
            </button>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Live preview</div>
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{type}</span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{topic}</span>
              </div>
              <div className="text-lg font-semibold text-white">{title || "Untitled draft"}</div>
              <div className="text-sm leading-6 text-neutral-400">{makePreview(body, 180)}</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function OnboardingPage({ selectedInterests, setSelectedInterests, setCurrentPage }: OnboardingPageProps) {
  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 sm:p-10 lg:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
            <Layers3 className="h-4 w-4" /> Early access onboarding
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Set up your finance interests.
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-400 sm:text-base">
            This helps Parabloo shape your early feed and topic suggestions. Start with the areas you care about most.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-wrap gap-3">
            {onboardingInterests.map((interest) => {
              const selected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm transition ${
                    selected
                      ? "bg-emerald-400 text-neutral-950"
                      : "border border-white/10 bg-white/5 text-neutral-200 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  {selected && <Check className="h-4 w-4" />} {interest}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-5">
            <div>
              <div className="text-sm font-medium text-white">Selected interests</div>
              <div className="mt-1 text-sm text-neutral-400">
                {selectedInterests.length > 0 ? selectedInterests.join(", ") : "Choose at least one area to continue."}
              </div>
            </div>
            <button
              onClick={() => setCurrentPage("feed")}
              className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950"
            >
              Continue to Parabloo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ParablooPrototype() {
  const [currentPage, setCurrentPage] = useState<CurrentPage>("home");
  const [posts, setPosts] = useState(starterPosts);
  const [selectedPostId, setSelectedPostId] = useState(starterPosts[0].id);
  const [savedIds, setSavedIds] = useState([2, 7]);
  const [likedIds, setLikedIds] = useState([1, 4]);
  const [selectedInterests, setSelectedInterests] = useState(["Macroeconomics", "FX", "Policy"]);

  const openPost = (id: number) => {
    setSelectedPostId(id);
    setCurrentPage("post");
  };

  const toggleSave = (id: number) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleLike = (id: number) => {
    const liked = likedIds.includes(id);
    setLikedIds((prev) => (liked ? prev.filter((item) => item !== id) : [...prev, id]));
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, reactions: liked ? Math.max(post.reactions - 1, 0) : post.reactions + 1 }
          : post
      )
    );
  };

  const publishPost = ({ title, type, topic, body }: PublishInput) => {
    const newId = Math.max(...posts.map((post) => post.id)) + 1;
    const cleanedBody = body.trim();
    const preview = makePreview(cleanedBody, 145);
    const newPost = {
      id: newId,
      type,
      topic,
      title: title.trim() || "Untitled post",
      preview,
      author: currentUser.name,
      username: currentUser.username,
      body: cleanedBody || "Draft body",
      reactions: 0,
      createdAt: "Just now",
    };

    setPosts((prev) => [newPost, ...prev]);
    setSelectedPostId(newId);
    setCurrentPage("post");
  };

  const selectedPost = posts.find((post) => post.id === selectedPostId) || posts[0];
  const relatedPosts = posts.filter((post) => post.id !== selectedPostId).slice(0, 3);
  const savedPosts = posts.filter((post) => savedIds.includes(post.id));
  const currentUserPosts = posts.filter((post) => post.username === currentUser.username);

  let content = null;

  if (currentPage === "home") {
    content = (
      <HomePage
        posts={posts}
        onOpenPost={openPost}
        onToggleSave={toggleSave}
        onToggleLike={toggleLike}
        savedIds={savedIds}
        likedIds={likedIds}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  if (currentPage === "feed") {
    content = (
      <FeedPage
        posts={posts}
        savedIds={savedIds}
        likedIds={likedIds}
        onOpenPost={openPost}
        onToggleSave={toggleSave}
        onToggleLike={toggleLike}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  if (currentPage === "post") {
    content = (
      <PostPage
        post={selectedPost}
        relatedPosts={relatedPosts}
        savedIds={savedIds}
        likedIds={likedIds}
        onOpenPost={openPost}
        onToggleSave={toggleSave}
        onToggleLike={toggleLike}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  if (currentPage === "saved") {
    content = (
      <SavedPage
        savedPosts={savedPosts}
        onOpenPost={openPost}
        likedIds={likedIds}
        savedIds={savedIds}
        onToggleSave={toggleSave}
        onToggleLike={toggleLike}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  if (currentPage === "profile") {
    content = (
      <ProfilePage
        currentUserPosts={currentUserPosts}
        savedCount={savedIds.length}
        likedCount={likedIds.length}
        onOpenPost={openPost}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  if (currentPage === "create") {
    content = <CreatePage onPublish={publishPost} />;
  }

  if (currentPage === "onboarding") {
    content = (
      <OnboardingPage
        selectedInterests={selectedInterests}
        setSelectedInterests={setSelectedInterests}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  return <AppShell currentPage={currentPage} setCurrentPage={setCurrentPage}>{content}</AppShell>;
}
