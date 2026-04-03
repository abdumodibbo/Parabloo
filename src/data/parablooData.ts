import type { CurrentUser, Post, QuestAction, QuestActionKey } from "../types/parabloo";

export const currentUser: CurrentUser = {
  name: "Abdulrahman Modibbo",
  username: "@abdulrahman",
  bio: "Business student, finance learner, and early-stage macro writer interested in markets, policy, and structured finance thinking.",
  role: "Emerging finance thinker",
};

export const topics = [
  "Markets",
  "Investing",
  "Economy",
  "Business",
  "Policy",
  "Data",
  "Personal Finance",
  "Crypto",
];

export const contentTypes = [
  "Insight",
  "Breakdown",
  "Data Note",
  "Research Note",
  "Journal",
  "Policy Note",
  "Market View",
  "Comparative Analysis",
];

export const starterPosts: Post[] = [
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

export const onboardingInterests = [
  "Macroeconomics",
  "Stocks",
  "Banking",
  "Policy",
  "FX",
  "Crypto",
  "Personal Finance",
  "Nigeria Business",
];

export const questActions: Record<QuestActionKey, QuestAction> = {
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
