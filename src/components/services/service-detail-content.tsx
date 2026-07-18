import React from 'react';
import { Check } from 'lucide-react';
import { Service } from '@/core/types';

interface ServiceDetailContentProps {
  service: Service;
}

export default function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  return (
    <section className="py-24 lg:py-32 bg-transparent transition-colors duration-500">
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <h2 className="text-4xl lg:text-5xl font-bold mb-10 leading-tight text-foreground">
              Solving complex problems with{" "}
              <span className="text-brand-lime">
                intelligent engineering.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              At MindLabs, we don't just provide services; we architect
              solutions that scale with your ambitions. Our approach to{" "}
              {service.title} combines deep technical expertise with a
              thorough understanding of your business goals.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-brand-lime/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-brand-lime" />
                  </div>
                  <span className="font-bold text-foreground/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative reveal">
            <div className="rounded-[2rem] overflow-hidden shadow-3xl aspect-[4/5] border border-border bg-muted/20">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 opacity-90 dark:opacity-70"
              />
            </div>
            {/* Floating highlight */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-lime rounded-full blur-3xl opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
