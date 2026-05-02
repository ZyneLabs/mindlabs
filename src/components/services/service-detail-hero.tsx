import React from 'react';
import { Service } from '@/core/types';

interface ServiceDetailHeroProps {
  service: Service;
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 bg-background overflow-hidden transition-colors duration-500">
      {/* Background shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 rounded-l-[200px] blur-3xl"></div>

      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="max-w-[800px] reveal">
          <div className="inline-flex items-center gap-3 bg-muted/50 backdrop-blur-xl border border-border px-5 py-2.5 rounded-full mb-10">
            <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-blue dark:text-brand-lime">
              Our Expertise
            </span>
          </div>

          <h1 className="text-5xl lg:text-8xl font-bold font-serif leading-[1.1] text-foreground mb-8">
            {service.title}
          </h1>

          <p className="text-xl lg:text-2xl text-muted-foreground font-medium leading-relaxed max-w-[600px]">
            {service.description}
          </p>
        </div>
      </div>

      {/* Decorative floating icon/shape */}
      <div className="absolute top-1/2 right-[10%] -translate-y-1/2 hidden lg:block float-item">
        <div className="w-64 h-64 bg-brand-blue/10 dark:bg-brand-blue/20 rounded-[2rem] rotate-45 flex items-center justify-center backdrop-blur-3xl border border-border transition-colors duration-500">
          <div className="w-32 h-32 bg-brand-lime/20 rounded-full blur-xl animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
