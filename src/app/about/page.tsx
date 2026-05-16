import { MissionVisionSection, AboutContent } from "@/components/about";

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

      <MissionVisionSection />
    </main>
  );
}
