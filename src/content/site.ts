export const site = {
  name: "David Oh",
  headlineBefore: "I work in ",
  headlineLink: ["data", "engineering"],
  headlineAfter: ".",
  lastSeen:
    "David Oh. Before that, finance. Chicago for a long time. Southern California now. Updated August 2026. Still finding the new place. Days are the job. Evenings I'm trying to see if a small practice of my own is a real thing.",
  email: "davidoh2018@gmail.com",
} as const;

export const mailto = `mailto:${site.email}`;
