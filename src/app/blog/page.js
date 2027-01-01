import BlogPageContent from "@/components/BlogPage";
import Footer from "@/components/Footer";

export default function BlogPage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <BlogPageContent />
      </main>
      <Footer />
    </>
  );
}