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
import { HOW_WE_WORK, WHY_CHOOSE_US } from "@/core/constants";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <AboutSection />
      <PartnersSection />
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

      {/* Why Choose MindLabs — Stacked Card Flip */}
      <StackedCardSection
        id="why-choose-us"
        cards={WHY_CHOOSE_US}
        header={
          <div key="why-choose-us-header" className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-[700px]">
              <span className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-3 sm:mb-4 block">The MindLabs Advantage</span>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-serif text-foreground leading-[1.1] tracking-tight">
                Why Choose <br />
                <span className="text-muted-foreground">MindLabs?</span>
              </h2>
            </div>
            <p className="text-base sm:text-lg text-muted-foreground max-w-[400px] leading-relaxed">
              Strategic innovation and secure-by-design architecture that scale seamlessly.
            </p>
          </div>
        }
      />

      <ClientsSection />
      <Testimonials />
    </>
  );
}
