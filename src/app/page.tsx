import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ImgsSection from "@/components/ImgsSection";
import Features from "@/components/Features";
import ImageSection from "@/components/ImageSection";
import SchnellSection from "@/components/SchnellSection";
import NavSection from "@/components/NavSection";
import MapSection from "@/components/MapSection";

import ContactSection from "@/components/ContactSection";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="wrapper">
      <Header />
      <main className="page">
        <Hero />
        <ImgsSection />
        <Features />
        <AboutSection />
        <ImageSection />
        <SchnellSection />
        <NavSection />
        {/* <MapSection /> */}

        <ContactSection />
        {/* <Testimonials /> */}
      </main>
      <Footer />
    </div>
  );
}
