// Shared site facts. Edit here and every page picks it up.

export const site = {
  name: "Drezdan Analytics",
  legalName: "Drezdan Analytics LLC",
  founder: "Drezdan Dale",
  url: "https://www.drezdandale.com",
  tagline: "Strategy. Engineering. Execution.",
  description:
    "Drezdan Analytics is a founder-led data, AI and technology consultancy. I take complex business problems from discovery through enterprise deployment.",
  email: "drezdan@drezdandale.com",
  calendly: "https://calendly.com/drezdan-drezdandale",
  linkedin: "https://www.linkedin.com/in/drezdan-dale/",
};

// Entity facts for structured data (app/lib/jsonld.ts). Confirmed by Drezdan
// 2026-12-08. No street address is published, by decision.
export const entity = {
  foundingDate: "2026-03-13", // LLC formation date; founded March 2026
  base: { locality: "Chicago", region: "IL", country: "US" },
  areaServed: "United States",
  logo: { src: "/logo.png", width: 512, height: 512 }, // 512px export of app/icon.svg
  // Personal professional profiles of the founder. The company has no
  // profiles of its own yet; add them to companyProfiles when it does.
  founderProfiles: ["https://www.linkedin.com/in/drezdan-dale/", "https://github.com/Drez22"],
  companyProfiles: [] as string[],
  education: "John Carroll University",
  industries: ["Private Lending", "Banking", "Financial Services", "Legal Services"],
};

// Founder portrait. To swap in new photography, replace the file (any size,
// ideally 4:5 and at least 800px wide) and adjust position if the face is not
// centered. The frame keeps a 4:5 crop, so layouts do not change.
export const founderPhoto = {
  src: "/drez-headshot.jpg",
  alt: "Drezdan Dale, founder of Drezdan Analytics",
  position: "50% 30%",
};

export const nav = [
  { label: "Selected Work", href: "/work" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Assessment", href: "/assessment" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export const contactCta = { label: "Let's Talk", href: "/contact" };
