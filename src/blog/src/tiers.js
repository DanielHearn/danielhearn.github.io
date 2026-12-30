// The four review verdicts. A post's `review` frontmatter, lower-cased with
// dashes, matches `key` and picks the colour (.tier--<key> in style.css).
export const tiers = [
  {
    key: "highly-recommended",
    name: "Highly Recommended",
    summary: "Nearly everyone, at any price",
  },
  {
    key: "recommended",
    name: "Recommended",
    summary: "Buy once the top tier is covered",
  },
  {
    key: "pick-up-on-sale",
    name: "Pick up on Sale",
    summary: "Only at a discount",
  },
  { key: "do-not-recommend", name: "Do Not Recommend", summary: "Skip it" },
]

export const tierClass = review =>
  `tier--${review.toLowerCase().replace(/ /g, "-")}`
