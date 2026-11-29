export const internationalPath = "/services/international";

export const internationalGuides = [
  { slug: "microbrewery-setup-cost-mauritius", title: "Microbrewery setup cost in Mauritius", summary: "Build an installed-cost budget and estimate break-even volume." },
  { slug: "resort-brewery-feasibility-seychelles", title: "Resort brewery feasibility in Seychelles", summary: "Use outlet sales and occupancy to test demand across seasons." },
  { slug: "opening-a-microbrewery-in-kenya", title: "Opening a microbrewery in Kenya", summary: "Review your proposed site, approval path and sales assumptions." },
  { slug: "compare-brewery-equipment-quotes-east-africa", title: "Comparing brewery equipment quotes in East Africa", summary: "Compare installed costs, commissioning and supplier support." },
  { slug: "sizing-a-brewery-for-a-fiji-resort", title: "Sizing a brewery for a Fiji resort", summary: "Turn weekly beer sales into batch, tank and cold-room requirements." },
];

export function findInternationalGuide(source: string | undefined) {
  return internationalGuides.find(({ slug }) => slug === source);
}
