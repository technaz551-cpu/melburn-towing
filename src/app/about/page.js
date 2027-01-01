import AboutPageContent from "@/components/AboutPage";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <AboutPageContent />
      </main>
      <Footer />
    </>
  );
}