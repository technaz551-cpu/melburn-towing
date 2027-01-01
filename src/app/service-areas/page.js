import Footer from "@/components/Footer";
import ServiceAreasPageContent from "@/components/ServiceAreasPage";

export default function ServiceAreasPage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <ServiceAreasPageContent />
      </main>
      <Footer />
    </>
  );
}