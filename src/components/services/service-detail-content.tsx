'use client';

import { useRef } from 'react';
import { Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Service } from '@/core/types';

gsap.registerPlugin(ScrollTrigger);

interface ServiceDetailContentProps {
  service: Service;
}

export default function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap(() => {
    if (!containerRef.current) return;

    // Text & Solutions list reveal on scroll
    gsap.from('.detail-text-col', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });
  }, containerRef);

  return (
    <section ref={containerRef} className="py-20 lg:py-28 bg-transparent transition-colors duration-500">
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="detail-text-col">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 leading-tight text-foreground font-serif max-w-3xl">
            Solving complex problems with{' '}
            <span className="text-brand-lime">
              intelligent engineering.
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-3xl">
            {service.detailedContent || `At MindLabs, we don't just provide services; we architect solutions that scale with your ambitions. Our approach to ${service.title} combines deep technical expertise with a thorough understanding of your business goals.`}
          </p>

          {/* Partner Callout if available */}
          {service.partner && (
            <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-card border border-brand-lime/20 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 max-w-3xl">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-lime/10 border border-brand-lime/30 flex items-center justify-center text-brand-lime shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-lime animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-brand-lime">
                    {service.partner.badge || "Partner Infrastructure"}
                  </div>
                  <p className="text-sm text-foreground/90 font-medium">
                    {service.partner.description || "Dedicated scraping APIs, live datasets & global proxy network"}
                  </p>
                </div>
              </div>
              {service.partner.url && (
                <a
                  href={service.partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-lime hover:underline shrink-0"
                >
                  About {service.partner.name}
                  <span className="text-sm">↗</span>
                </a>
              )}
            </div>
          )}

          {/* Industries Served if available */}
          {service.industries && service.industries.length > 0 && (
            <div className="mb-12 p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-brand-lime" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-foreground">
                  {service.industriesTitle || "Industries Served"}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.industries.map((industry, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-muted border border-border text-foreground/80 hover:border-brand-lime/40 hover:text-brand-lime transition-colors"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          )}

          {!!service.solutions?.length && !!service.services?.length ? (
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* Solutions Column */}
              <div className="p-8 rounded-[2rem] border border-border bg-card shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2.5 border-b border-border/50 pb-4">
                  <span className="w-2.5 h-2.5 bg-brand-lime rounded-full" />
                  {service.solutionsTitle || 'Solutions'}
                </h3>
                <div className="space-y-4">
                  {service.solutions.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-6 h-6 rounded-lg bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                        <Check className="w-3.5 h-3.5 text-brand-lime" strokeWidth={2.5} />
                      </div>
                      <span className="text-foreground/90 font-medium text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services Column */}
              {service.servicesTitle && (
                <div className="p-8 rounded-[2rem] border border-border bg-card shadow-sm space-y-6">
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-2.5 border-b border-border/50 pb-4">
                    <span className="w-2.5 h-2.5 bg-brand-lime rounded-full" />
                    {service.servicesTitle}
                  </h3>
                  <div className="space-y-4">
                    {service.services.map((item, idx) => (
                      <div key={idx} className="flex gap-3 items-start">
                        <div className="w-6 h-6 rounded-lg bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                          <Check className="w-3.5 h-3.5 text-brand-lime" strokeWidth={2.5} />
                        </div>
                        <span className="text-foreground/90 font-medium text-sm leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 rounded-[2rem] border border-border bg-card shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2.5 border-b border-border/50 pb-4">
                <span className="w-2.5 h-2.5 bg-brand-lime rounded-full" />
                {service.solutionsTitle || (typeof service.services === 'string' ? service.services : 'Key Capabilities')}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {service.features.map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start p-4 rounded-xl bg-muted/40 border border-border/40">
                    <div className="w-6 h-6 rounded-lg bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                      <Check className="w-3.5 h-3.5 text-brand-lime" strokeWidth={2.5} />
                    </div>
                    <span className="text-foreground/90 font-medium text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.footerText && (
            <p className="mt-12 text-sm sm:text-base text-muted-foreground pt-6 font-medium italic leading-relaxed border-t border-border/40">
              {service.footerText}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

