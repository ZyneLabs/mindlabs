import { ContactFormCard, ContactInfo } from "@/components/contact";
import { 
  Hero, 
  Features, 
  AboutSection, 
  ImageSection, 
  SchnellSection, 
  NavSection, 
  Testimonials 
} from "@/components/home";
import { MapSection } from "@/components/shared";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <AboutSection />
      <ImageSection />
      <SchnellSection />
      <NavSection />
      <MapSection />
      <Testimonials />
      
    </>
  );
}
