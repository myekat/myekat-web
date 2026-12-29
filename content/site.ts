// All visible text lives in site.json. This file only adds what is known at build time.
import content from "./site.json";

export { content };
export const siteUrl = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
