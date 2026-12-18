import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about/", "/work/", "/experience/", "/thinking/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p || "/"}`, changeFrequency: "monthly" as const })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}/`, changeFrequency: "yearly" as const })),
  ];
}
