import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { Feed } from "feed";
import { getAllPosts } from "../lib/blog";
import { siteConfig } from "../lib/site-config";

async function main() {
  const posts = await getAllPosts();
  const feed = new Feed({
    title: `${siteConfig.title} RSS Feed`,
    description: siteConfig.description,
    id: siteConfig.url,
    link: siteConfig.url,
    language: "en",
    favicon: `${siteConfig.url}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${siteConfig.author.name}`,
    generator: "Next.js + feed",
    feedLinks: {
      rss2: `${siteConfig.url}/rss.xml`,
    },
    author: {
      name: siteConfig.author.name,
      email: siteConfig.contact.email,
      link: siteConfig.url,
    },
  });

  posts.forEach((post) => {
    feed.addItem({
      title: post.title,
      id: `${siteConfig.url}/blog/${post.slug}/`,
      link: `${siteConfig.url}/blog/${post.slug}/`,
      description: post.description,
      content: post.excerpt,
      date: new Date(post.date),
      author: [{ name: siteConfig.author.name, email: siteConfig.contact.email }],
    });
  });

  const publicDirectory = path.join(process.cwd(), "public");
  await mkdir(publicDirectory, { recursive: true });
  await writeFile(path.join(publicDirectory, "rss.xml"), feed.rss2(), "utf8");
}

void main();
