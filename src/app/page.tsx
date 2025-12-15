import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TrustIndicators from "@/components/TrustIndicators";
import ProductCategories from "@/components/ProductCategories";
import AboutSection from "@/components/AboutSection";
import ConsultancyCallout from "@/components/ConsultancyCallout";
import LocationContact from "@/components/LocationContact";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

export const metadata: Metadata = {
  title: "Ukuaji Agrovet Distributors | Premium Agricultural Solutions in Kenya",
  description: "Leading supplier of animal feeds, veterinary medicines, agrochemicals, seeds, and fertilizers in Murang'a, Kenya. Expert agricultural consultancy services.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-dark">
      <Navigation />
      <HeroSection />
      <TrustIndicators />
      <ProductCategories />
      <AboutSection />
      <ConsultancyCallout />
      <LocationContact />
      <Footer />
      <WhatsAppFAB />
    </main>
  );
}
