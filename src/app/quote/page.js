import Footer from "@/components/Footer";
import GetAQuote from "@/components/GetAQuote";

export default function QuotePage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <GetAQuote />
      </main>
      <Footer />
    </>
  );
}