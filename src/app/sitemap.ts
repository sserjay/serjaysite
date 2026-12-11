import type { MetadataRoute } from "next";
import { CASES_DATA } from "@/config/cases.data";

const siteUrl = "https://serjaysite.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects: MetadataRoute.Sitemap = CASES_DATA.map((project) => ({
    url: `${siteUrl}/cases/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projects,
  ];
}
