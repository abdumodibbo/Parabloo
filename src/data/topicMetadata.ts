export interface TopicDefinition {
  name: string;
  slug: string;
  description: string;
}

export const topicDefinitions: TopicDefinition[] = [
  {
    name: "Markets",
    slug: "markets",
    description: "Track ideas on market moves, sector positioning, rates, and investor behavior through a finance-first lens.",
  },
  {
    name: "Investing",
    slug: "investing",
    description: "Follow practical thinking on capital allocation, asset selection, risk, and long-term investing decisions.",
  },
  {
    name: "Economy",
    slug: "economy",
    description: "Explore macro pressure points, inflation, currency shifts, growth, and how policy meets real economic conditions.",
  },
  {
    name: "Business",
    slug: "business",
    description: "Read structured takes on companies, operating pressure, financing conditions, and the realities shaping business performance.",
  },
  {
    name: "Policy",
    slug: "policy",
    description: "See how fiscal, monetary, and regulatory decisions ripple through consumers, firms, and financial markets.",
  },
  {
    name: "Data",
    slug: "data",
    description: "Use data notes and evidence-led breakdowns to understand trends, signals, and what the numbers actually imply.",
  },
  {
    name: "Personal Finance",
    slug: "personal-finance",
    description: "Discover grounded lessons on saving, learning to invest, and building financial judgment one step at a time.",
  },
  {
    name: "Crypto",
    slug: "crypto",
    description: "Browse structured thinking on digital assets, market narratives, policy pressure, and how crypto fits into wider finance.",
  },
];

export function getTopicDefinitionBySlug(slug: string) {
  return topicDefinitions.find((topic) => topic.slug === slug) ?? null;
}
