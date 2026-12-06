import type { MetadataRoute } from "next"
import { PATHS, URL_ } from "@/lib/seo"

export const dynamic = "force-static"
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString().slice(0, 10)
  return PATHS.map((p, i) => ({ url: `${URL_}${p}`, lastModified, changeFrequency: "weekly", priority: i === 0 ? 1 : 0.7 }))
}
