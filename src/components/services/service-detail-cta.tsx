'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Button } from '@/components/ui';
import { Service } from '@/core/types';

gsap.registerPlugin(ScrollTrigger);

interface ServiceDetailCTAProps {
  service: Service;
}

// Customized CTA content per service
const SERVICE_CTA_CONFIG: Record<string, {
  titleNode: React.ReactNode;
  description: string;
  buttonText: string;
}> = {
  'hardware-peripherals': {
    titleNode: <>Let&apos;s modernize your <span className="text-brand-lime">IT & Hardware</span> infrastructure</>,
    description: "Consult with our technology hardware specialists to equip your workforce with enterprise-grade workstations, servers, interactive displays, and complete lifecycle support.",
    buttonText: "Consult on IT & Hardware",
  },
  'networking': {
    titleNode: <>Let&apos;s architect your <span className="text-brand-lime">Enterprise Network</span></>,
    description: "Connect your enterprise with high-performance routing, switching, Wi-Fi, and SD-WAN architectures engineered for zero-downtime reliability.",
    buttonText: "Talk to a Network Specialist",
  },
  'cybersecurity-solutions': {
    titleNode: <>Let&apos;s strengthen your <span className="text-brand-lime">Cybersecurity</span> defenses</>,
    description: "Protect your perimeter with Next-Gen Firewalls, Zero Trust identity controls, 24/7 SOC monitoring, and comprehensive security assurance.",
    buttonText: "Talk to a Security Specialist",
  },
  'infrastructure-cloud': {
    titleNode: <>Let&apos;s build your <span className="text-brand-lime">Cloud & Infrastructure</span> backbone</>,
    description: "Design and implement secure, high-performance hybrid cloud deployments, virtualization, and disaster recovery architectures designed for scale.",
    buttonText: "Talk to a Cloud Specialist",
  },
  'audio-visual-solutions': {
    titleNode: <>Let&apos;s transform your <span className="text-brand-lime">Audio Visual</span> environments</>,
    description: "Design intelligent collaboration spaces, executive boardrooms, video conferencing, and LED video walls tailored to your enterprise workspace.",
    buttonText: "Talk to an AV Specialist",
  },
  'ai-automation': {
    titleNode: <>Let&apos;s accelerate with <span className="text-brand-lime">AI & Intelligent Automation</span></>,
    description: "Transition manual processes into intelligent, automated ecosystems with generative AI, Robotic Process Automation (RPA), and predictive analytics pipelines.",
    buttonText: "Talk to an AI Specialist",
  },
  'data-analytics': {
    titleNode: <>Turn live web data into <span className="text-brand-lime">Competitive Advantage</span></>,
    description: "Access dedicated scraping APIs, high-velocity datasets, and global proxy networks built to feed your AI & analytics pipelines with our partner Syphoon.",
    buttonText: "Explore Syphoon",
  },
};

export default function ServiceDetailCTA({ service }: ServiceDetailCTAProps) {
  const containerRef = useRef<HTMLElement>(null);
  const config = SERVICE_CTA_CONFIG[service.slug] || {
    titleNode: <>Let&apos;s modernize your <span className="text-brand-lime">{service.title}</span> ecosystem</>,
    description: `Schedule a consultation with our experts and discover how ${service.title} can transform your operations.`,
    buttonText: "Talk to an Expert",
  };

  useGsap(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      containerRef.current.querySelector('.detail-cta-box'),
      {
        scale: 0.92,
        y: 60,
        opacity: 0,
      },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
      }
    ).from(
      containerRef.current.querySelectorAll('.detail-cta-item'),
      {
        y: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=0.4'
    );
  }, containerRef);

  return (
    <section ref={containerRef} className="py-20 lg:py-28 px-5 bg-transparent transition-colors duration-500">
      <div className="mx-auto max-w-[1248px]">
        <div className="detail-cta-box bg-gradient-to-br from-brand-lime/15 via-muted to-brand-blue/10 rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-border shadow-2xl">
          <div className="relative z-10 text-center">
            {service.partner ? (
              <span className="detail-cta-item text-brand-lime font-bold tracking-widest uppercase text-[11px] mb-5 inline-flex items-center gap-2 bg-brand-lime/10 border border-brand-lime/30 px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                MindLabs × {service.partner.name}
              </span>
            ) : (
              <span className="detail-cta-item text-brand-lime font-bold tracking-widest uppercase text-[11px] mb-5 block">
                Ready to Get Started?
              </span>
            )}

            <h2 className="detail-cta-item text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-4 font-serif leading-tight max-w-[760px] mx-auto">
              {config.titleNode}
            </h2>

            <p className="detail-cta-item text-sm sm:text-base text-muted-foreground mb-8 max-w-[580px] mx-auto leading-relaxed">
              {config.description}
            </p>

            <div className="detail-cta-item flex flex-wrap gap-3.5 justify-center items-center">
              {service.partnerCTA ? (
                <>
                  <Button
                    asChild
                    className="btn-primary h-auto group px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full"
                  >
                    <a href={service.partnerCTA.url || "https://syphoon.com"} target="_blank" rel="noopener noreferrer">
                      <span>{service.partnerCTA.buttonText || config.buttonText}</span>
                      <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="btn-outline h-auto group px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full"
                  >
                    <Link href="/contact">
                      <span>Talk to MindLabs Team</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="btn-outline h-auto group px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full"
                  >
                    <Link href="/services">
                      <span>View All Services</span>
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    asChild
                    className="btn-primary h-auto group px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full"
                  >
                    <Link href="/contact">
                      <span>{config.buttonText}</span>
                      <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="btn-outline h-auto group px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full"
                  >
                    <Link href="/services">
                      <span>View All Services</span>
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </>
              )}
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

