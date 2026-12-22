import React from 'react';
import { HEALTHCARE_CONTENT } from '@/core/constants';

export default function HealthcareHero() {
  const { title, subtitle, tagline, badges, whoWeAre } = HEALTHCARE_CONTENT;

  return (
    <section className="relative pt-36 pb-20 lg:pt-48 lg:pb-32 bg-transparent overflow-hidden transition-colors duration-500">
      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-6 reveal">
            <div className="inline-flex items-center gap-3 bg-muted/50 backdrop-blur-xl border border-border px-5 py-2.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">
                Healthcare Focus
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-bold font-serif leading-[1.12] text-foreground mb-4">
              {title}
            </h1>
            <h2 className="text-lg lg:text-2xl font-medium text-brand-lime mb-5 font-serif">
              {subtitle}
            </h2>

            <p className="text-base lg:text-lg text-muted-foreground font-medium leading-relaxed max-w-[560px] mb-8">
              {tagline}
            </p>

            {/* Badges list */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {badges.map((badge, i) => (
                <span key={i} className="text-xs font-bold uppercase tracking-wider text-muted-foreground border border-border px-4 py-2 rounded-full bg-muted/30">
                  {badge}
                </span>
              ))}
            </div>

            {/* Who We Are Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/40">
              {whoWeAre.stats.map((stat, i) => (
                <div key={i} className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col justify-between">
                  <span className="text-2xl lg:text-3xl font-bold text-brand-lime mb-1.5 font-serif">{stat.value}</span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Image (Full Width) */}
          <div className="lg:col-span-6 pt-4 w-full">
            <div className="relative w-full">
              <div className="absolute -inset-4 bg-brand-lime/15 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none"></div>
              
              <div className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl border border-border bg-card group">
                <div className="relative w-full overflow-hidden bg-muted/20 p-2 sm:p-3">
                  <img
                    src="/images/healthcare_industry.jpg"
                    alt="Healthcare Sector"
                    className="w-full h-auto rounded-[1.25rem] sm:rounded-[1.5rem] object-contain block transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              </div>

              {/* Floating highlight */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-lime rounded-full blur-3xl opacity-20 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
