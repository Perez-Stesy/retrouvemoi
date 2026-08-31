import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/messages"],
      },
    ],
    sitemap: "https://retrouvemoi-benin.com/sitemap.xml",
  };
}
