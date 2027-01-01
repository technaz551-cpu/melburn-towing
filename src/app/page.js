import About from "@/components/About";
import Footer from "@/components/Footer";
import GoogleReviews from "@/components/GoogleReviews";
import Hero from "@/components/Hero";
import PartnerLogos from "@/components/PartnerLogos";
import Process from "@/components/Process";
import ServiceAreas from "@/components/ServiceAreas";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        <Hero />
        <Services />
        <Process />
        <About />
        <PartnerLogos />
        <ServiceAreas />
        <WhyChooseUs />
        <GoogleReviews />
      </main>
      <Footer />
    </>
  );
}