import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { SignatureMenu } from "@/components/sections/SignatureMenu";
import { PromoStrip } from "@/components/sections/PromoStrip";
import { Gallery } from "@/components/sections/Gallery";
import { WFCMode } from "@/components/sections/WFCMode";
import { LocationHours } from "@/components/sections/LocationHours";
import { Outlets } from "@/components/sections/Outlets";
import { Reviews } from "@/components/sections/Reviews";
import { BackToTop } from "@/components/shared/BackToTop";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyUs />
        <SignatureMenu />
        <PromoStrip />
        <Gallery />
        <WFCMode />
        <LocationHours />
        <Outlets />
        <Reviews />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
