import React from 'react';
import { HEALTHCARE_CONTENT } from '@/core/constants';

export default function HealthcareHero() {
  const { title, subtitle, tagline, badges, whoWeAre } = HEALTHCARE_CONTENT;

  return (
    <section className="relative pt-36 pb-20 lg:pt-48 lg:pb-32 bg-transparent overflow-hidden transition-colors duration-500">
      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7 reveal">
            <div className="inline-flex items-center gap-3 bg-muted/50 backdrop-blur-xl border border-border px-5 py-2.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">
                Healthcare Focus
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-serif leading-[1.1] text-foreground mb-4">
              {title}
            </h1>
            <h2 className="text-xl lg:text-3xl font-medium text-brand-lime mb-6 font-serif">
              {subtitle}
            </h2>

            <p className="text-lg lg:text-xl text-muted-foreground font-medium leading-relaxed max-w-[700px] mb-10">
              {tagline}
            </p>

            {/* Badges list */}
            <div className="flex flex-wrap gap-2.5 mb-12">
              {badges.map((badge, i) => (
                <span key={i} className="text-xs font-bold uppercase tracking-wider text-muted-foreground border border-border px-4 py-2 rounded-full bg-muted/30">
                  {badge}
                </span>
              ))}
            </div>

            {/* Who We Are Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-border/40">
              {whoWeAre.stats.map((stat, i) => (
                <div key={i} className="p-6 rounded-2xl bg-card border border-border flex flex-col justify-between">
                  <span className="text-3xl lg:text-4xl font-bold text-brand-lime mb-2 font-serif">{stat.value}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Image replacing diamond */}
          <div className="lg:col-span-5 pt-4">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              <div className="absolute -inset-4 bg-brand-lime/15 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none"></div>
              
              <div className="relative rounded-[2rem] overflow-hidden border border-border/80 bg-card shadow-2xl group">
                <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src="/images/healthcare_industry.jpg"
                    alt="Healthcare Sector"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/80">
                    <span className="font-semibold tracking-wide">Healthcare Facilities & Hospitals</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-lime bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 shrink-0 ml-2">
                      Healthcare
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
