import Footer from "@/components/Footer";
import GoogleReviews from "@/components/GoogleReviews";
import ServicesPageContent from "@/components/ServicesPage";

export default function ServicesPage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <ServicesPageContent />
        <GoogleReviews />
      </main>
      <Footer />
    </>
  );
}