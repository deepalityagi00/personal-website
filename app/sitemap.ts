import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/resume",
    "/contact",
    "/projects",
    "/blog",
  ];
  const posts = await getAllPosts();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}/`.replace(/(?<!:)\/{2,}/g, "/"),
      lastModified: new Date().toISOString(),
    })),
    ...posts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}/`,
      lastModified: post.date,
    })),
  ];
}
