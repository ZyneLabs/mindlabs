import { MissionVisionSection, AboutContent } from "@/components/about";
import { StackedCardSection } from "@/components/home";
import { WHY_CHOOSE_US } from "@/core/constants";

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Simple Hero Section for About Page */}
      <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
        <div className="mx-auto max-w-[1248px] px-5 relative z-10 text-center">
               <span className="text-brand-lime font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Company Profile</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-foreground tracking-tight mb-6 max-w-[900px] mx-auto leading-tight">
            Empowering High-Performance <span className="text-brand-blue">Businesses & Governments</span>
          </h1>
        
        </div>
      </section>

      <AboutContent />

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

      <MissionVisionSection />
    </main>
  );
}
