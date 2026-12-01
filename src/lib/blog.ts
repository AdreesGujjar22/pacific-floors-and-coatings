import blogData from "@/data/blog-posts.json";

export type BlogPost = {
  no: number;
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  imageUrl: string;
  imageAltText: string;
  contentHtml: string;
};

export const blogPosts = blogData as BlogPost[];
export const BLOG_PAGE_SIZE = 6;

const safeHtmlTags = new Set(["p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "b", "em", "i", "blockquote", "br", "hr"]);

export function getSafeBlogImageUrl(value: string) {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeBlogHtml(html: string) {
  const withoutExecutableContent = html.replace(/<(script|style|iframe|object|embed|svg|math|template|noscript)[^>]*>[\s\S]*?<\/(script|style|iframe|object|embed|svg|math|template|noscript)[^>]*>/gi, "");
  return withoutExecutableContent
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?([a-z][a-z0-9-]*)[^>]*>/gi, (tag, name: string) => {
      const normalizedName = name.toLowerCase();
      if (!safeHtmlTags.has(normalizedName)) return "";
      return tag.startsWith("</") ? `</${normalizedName}>` : `<${normalizedName}>`;
    });
}
