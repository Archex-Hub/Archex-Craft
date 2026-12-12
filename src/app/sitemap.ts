import type { MetadataRoute } from "next";
import { CONCEPTS } from "@/data/concepts";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://craft.archexweb.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const conceptRoutes: MetadataRoute.Sitemap = CONCEPTS.map((concept) => ({
    url: `${BASE_URL}/work/${concept.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/pricing`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    ...conceptRoutes,
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
