// Industry pages. The four industries are named the same way everywhere
// (site copy, metadata, structured data). An industry gets a link wherever it
// is mentioned only once its page is published here.

export const industryNames = ["Private Lending", "Banking", "Financial Services", "Legal Services"] as const;
export type IndustryName = (typeof industryNames)[number];

export const industryPages: Partial<Record<IndustryName, string>> = {
  "Private Lending": "/industries/private-lending",
};

// Case-insensitive, so labels such as "Private lending" also resolve.
export function industryHref(name: string): string | undefined {
  const match = industryNames.find((n) => n.toLowerCase() === name.toLowerCase());
  return match ? industryPages[match] : undefined;
}

export const publishedIndustries = industryNames.filter((n) => industryPages[n]);
