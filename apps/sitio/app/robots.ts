import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const produccion = process.env.AMBIENTE === "produccion";
  const base = process.env.SITIO_URL ?? "http://localhost:3000";
  return produccion
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
