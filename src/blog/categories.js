/**
 * The blog's topics. Every post sets `category` in its frontmatter to one of
 * the slugs below. Each category gets its own page (/<slug>/), its own RSS
 * feed (/<slug>/rss.xml) and only lists posts from that category.
 *
 * `links` are optional shortcuts shown on the category page.
 */
const categories = [
  {
    slug: "board-games",
    name: "Board Games",
    title: "Board Game Reviews and Opinion",
    description:
      "Board games are one of my favourite ways to spend an evening. Here are my reviews, solo play picks and print and play finds.",
    links: [
      { label: "Highly Recommended", to: "/tags/highly-recommend/" },
      { label: "Recommended", to: "/tags/recommend/" },
      { label: "Pick up on Sale", to: "/tags/pick-up-on-sale/" },
      { label: "Print and Play", to: "/tags/print-and-play/" },
      { label: "Opinion", to: "/tags/opinion/" },
    ],
  },
  {
    slug: "video-games",
    name: "Video Games",
    title: "Video Game Reviews",
    description:
      "When I'm not at the table, I'm usually playing video games. Here's what I've been playing and what I thought of it.",
    links: [],
  },
  {
    slug: "tech",
    name: "Tech",
    title: "Tech and Other Posts",
    description:
      "Software, tech and whatever else doesn't fit under games. I write about it here when I have something worth saying.",
    links: [],
  },
]

const categorySlugs = categories.map(category => category.slug)

const getCategory = slug => categories.find(category => category.slug === slug)

module.exports = { categories, categorySlugs, getCategory }
