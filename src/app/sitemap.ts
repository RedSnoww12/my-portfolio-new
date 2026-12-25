import type { MetadataRoute } from "next";
import { gamePath, homePath, siteUrl } from "@/lib/site";

const address = (path: string) => (siteUrl + path).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: homePath, priority: 1 },
    { path: gamePath, priority: 0.5 },
  ].flatMap(({ path, priority }) => {
    const languages = { fr: address(path.fr), en: address(path.en) };

    return Object.values(languages).map((url) => ({
      url,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
