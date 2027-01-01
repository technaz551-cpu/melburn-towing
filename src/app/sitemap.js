import { BLOG_POSTS } from "@/lib/blogPosts";
import { getSiteUrl } from "@/lib/site";

const STATIC_PATHS = [
  "",
  "/about",
  "/services",
  "/service-areas",
  "/gallery",
  "/blog",
  "/quote",
  "/book",
];

export default function sitemap() {
  const siteUrl = getSiteUrl() ?? "http://localhost:3000";
  const lastModified = new Date();

  const staticEntries = STATIC_PATHS.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const blogEntries = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}