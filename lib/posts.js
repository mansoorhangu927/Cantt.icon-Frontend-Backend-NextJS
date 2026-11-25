export const posts = [
  {
    slug: "why-peshawar-cantt",
    title: "Why Peshawar Cantt Is Becoming a Preferred Commercial Address",
    excerpt:
      "Peshawar Cantt combines established infrastructure, institutional presence, commercial activity, and strong connectivity. For retailers and corporate tenants, location remains one of the most important drivers of long-term business value and capital preservation.",
    date: "Oct 2026",
    read: "5 min read",
    category: "Investment Insights",
    author: "Editorial Desk",
    role: "Real Estate Advisory",
    image: "/assets/blog-feature.webp",
    hero: "/assets/article-hero.webp",
    byline: "Wajeeha Zahid",
    published: "Published July 15, 2026",
    time: "11:08 AM",
    coords: "34°00'28\"N · 71°32'45\"E · 28 The Mall",
    featured: true,
    body: [
      { type: "p", text: "[Introductory paragraph. Short, plain and direct, setting up the question the article answers.]" },
      { type: "h2", text: "Start with the business problem" },
      { type: "p", text: "[Body paragraph example. Keep paragraphs to three or four lines for comfortable reading.]" },
      { type: "h3", text: "A subheading for a deeper point" },
      { type: "list", items: ["[Bulleted list item one]", "[Bulleted list item two]", "[Bulleted list item three]"] },
      { type: "h2", text: "Review the current workflow" },
      { type: "p", text: "[Paragraph with an inline link example that is underlined and clearly identifiable.]" },
    ],
  },
  {
    slug: "corporate-office-address",
    title: "What Makes a Corporate Office a Strong Business Address?",
    excerpt: "What Makes a Corporate Office a Strong Business Address?",
    date: "Sept 21, 2026",
    read: "5 min read",
    category: "Corporate Offices",
    image: "/assets/blog-1.webp",
  },
];

export const blogFilters = [
  "All Insights",
  "Investment Insights",
  "Retail Business",
  "Corporate Offices",
  "Market Trends",
];

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}
