import { 
  Hero, 
  Features, 
  AboutSection, 
  NavSection, 
  Testimonials,
  StackedCardSection,
  PartnersSection,
  ClientsSection
} from "@/components/home";
import { ContactPopup } from "@/components/contact";
import { HOW_WE_WORK } from "@/core/constants";

export default function Home() {
  return (
    <div className="bg-muted transition-colors duration-500 ">
      <Hero />
      <Features />
      <PartnersSection />
      <AboutSection />
      <NavSection />

      {/* How We Work — Stacked Card Flip */}
      <StackedCardSection
        id="how-we-work"
        cards={HOW_WE_WORK}
        header={
          <div key="how-we-work-header" className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-[700px]">
              <span className="text-brand-lime font-bold tracking-widest uppercase text-xs mb-3 sm:mb-4 block">Our Process</span>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-serif text-foreground leading-[1.1] tracking-tight">
                How We <br />
                <span className="text-muted-foreground">Work</span>
              </h2>
            </div>
            <p className="text-base sm:text-lg text-muted-foreground max-w-[400px] leading-relaxed">
              A proven methodology that transforms complexity into clarity, delivering results at every stage.
            </p>
          </div>
        }
      />

      <ClientsSection />
      <Testimonials />
      <ContactPopup />
    </div>
  );
}
