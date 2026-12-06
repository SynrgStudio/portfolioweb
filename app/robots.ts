import type { MetadataRoute } from "next"
import { URL_ } from "@/lib/seo"

export const dynamic = "force-static"
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${URL_}/sitemap.xml` }
}
