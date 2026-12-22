import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';

export default function HealthcareCTA() {
  return (
    <section className="py-20 lg:py-28 px-5 bg-transparent transition-colors duration-500">
      <div className="mx-auto max-w-[1248px]">
        <div className="detail-cta-box bg-gradient-to-br from-brand-lime/15 via-muted to-brand-blue/10 rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-border shadow-2xl">
          <div className="relative z-10 text-center">
            <span className="detail-cta-item text-brand-lime font-bold tracking-widest uppercase text-[11px] mb-5 block">Ready to Get Started?</span>
            <h2 className="detail-cta-item text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-serif leading-tight max-w-[760px] mx-auto">
              Let&apos;s build your <span className="text-brand-lime">Healthcare</span> technology roadmap
            </h2>
            <p className="detail-cta-item text-sm sm:text-base text-muted-foreground mb-8 max-w-[580px] mx-auto leading-relaxed">
              Our healthcare specialists are ready to conduct a tailored clinical mobility, infrastructure, and compliance assessment for your organisation.
            </p>
            <div className="detail-cta-item flex flex-wrap gap-3.5 justify-center items-center">
              <Button asChild className="btn-primary h-auto px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full group">
                <Link href="/contact">
                  <span>Talk to our Healthcare Team</span>
                  <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-outline h-auto px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full group">
                <Link href="/industries">
                  <span>View All Industries</span>
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative ambient glowing orbs */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-lime opacity-10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand-blue opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}
