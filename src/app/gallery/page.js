import Footer from "@/components/Footer";
import GalleryPageContent from "@/components/GalleryPage";

export default function GalleryPage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <GalleryPageContent />
      </main>
      <Footer />
    </>
  );
}