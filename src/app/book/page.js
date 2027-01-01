import BookNow from "@/components/BookNow";
import Footer from "@/components/Footer";

export default function BookPage() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <BookNow />
      </main>
      <Footer />
    </>
  );
}