import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Service } from '@/core/types';

interface ServiceDetailCTAProps {
  service: Service;
}

export default function ServiceDetailCTA({ service }: ServiceDetailCTAProps) {
  return (
    <section className="pb-32 px-5 bg-transparent transition-colors duration-500">
      <div className="mx-auto max-w-[1248px] bg-card rounded-[2rem] p-12 lg:p-24 text-center relative overflow-hidden reveal border border-border shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 via-transparent to-transparent opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">
            Ready to modernize?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-[600px] mx-auto">
            Schedule a consultation with our experts and discover how{" "}
            {service.title} can transform your operations.
          </p>
          <Button
            asChild
            className="btn-lime h-auto text-lg py-5 px-10 group"
          >
            <a href="/contact">
              Talk to an Expert
              <ArrowRight className="ml-2 w-6 h-6 transition-transform group-hover:translate-x-1.5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
