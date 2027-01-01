import BlogArticlePageContent from "@/components/BlogArticlePage";
import Footer from "@/components/Footer";
import { getAllBlogSlugs, getBlogPostBySlug } from "@/lib/blogPosts";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Blog | Melbourne Towing" };
  return {
    title: `${post.title} | Melbourne Towing`,
    description: post.description,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <BlogArticlePageContent post={post} />
      </main>
      <Footer />
    </>
  );
}