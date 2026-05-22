import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");

type Frontmatter = {
  title?: string;
  description?: string;
  date?: string;
  tags?: string[];
  draft?: boolean;
  featured?: boolean;
};

export type BlogPostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  draft: boolean;
  featured: boolean;
  readingTime: string;
  excerpt: string;
};

export type BlogPost = BlogPostSummary & {
  content: string;
};

export async function getAllPosts(options?: {
  includeDrafts?: boolean;
}): Promise<BlogPostSummary[]> {
  const includeDrafts = options?.includeDrafts ?? false;
  const filenames = await readdir(BLOG_DIRECTORY);
  const posts = await Promise.all(
    filenames
      .filter((filename) => filename.endsWith(".mdx"))
      .map(async (filename) => {
        const slug = filename.replace(/\.mdx$/, "");
        const source = await readFile(path.join(BLOG_DIRECTORY, filename), "utf8");

        return parsePost(slug, source);
      }),
  );

  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((left, right) => right.date.localeCompare(left.date));
}

export async function getPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean },
): Promise<BlogPost | null> {
  const includeDrafts = options?.includeDrafts ?? false;
  const filenames = await readdir(BLOG_DIRECTORY);
  const filePath = path.join(BLOG_DIRECTORY, `${slug}.mdx`);

  if (!filenames.includes(`${slug}.mdx`)) {
    return null;
  }

  const source = await readFile(filePath, "utf8");
  const post = parsePost(slug, source);

  if (post.draft && !includeDrafts) {
    return null;
  }

  return post;
}

export async function getAdjacentPosts(slug: string) {
  const posts = await getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  return {
    previous: index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  };
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

function parsePost(slug: string, source: string): BlogPost {
  const { data, content, excerpt } = matter(source, {
    excerpt: true,
    excerpt_separator: "<!-- more -->",
  });
  const frontmatter = data as Frontmatter;
  const normalizedContent = content.replace("<!-- more -->", "").trim();

  if (!frontmatter.title || !frontmatter.description || !frontmatter.date) {
    throw new Error(`Post "${slug}" is missing required frontmatter.`);
  }

  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    date: new Date(frontmatter.date).toISOString(),
    tags: frontmatter.tags ?? [],
    draft: frontmatter.draft ?? false,
    featured: frontmatter.featured ?? false,
    readingTime: readingTime(normalizedContent).text,
    excerpt:
      excerpt?.trim() ||
      normalizedContent
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 180),
    content: normalizedContent,
  };
}
