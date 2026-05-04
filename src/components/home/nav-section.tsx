'use client';

import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/core/lib/utils';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function NavSection() {
  const [activeSection, setActiveSection] = useState('cybersecurity');
  const sidebarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const items = [
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Solutions',
      subtitle: 'Resilience is not optional',
      description: 'Our cybersecurity solutions are designed to strengthen your digital perimeter, protect sensitive data, and ensure regulatory compliance and brand trust.',
      features: ['Endpoint Protection & XDR', 'Zero Trust Architecture', 'Vulnerability Assessment (VAPT)'],
      img: '/images/cybersecurity_hero_card_1777468690258.png',
      reverse: false
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure & Cloud',
      subtitle: 'Secure & Scalable Backbone',
      description: 'We design high-performance environments that balance scalability with operational efficiency, whether on-premise, hybrid, or cloud native.',
      features: ['Network Architecture', 'Cloud Migration & Managed Services', 'Backup & Disaster Recovery'],
      img: '/images/cloud_infrastructure_card_1777468707406.png',
      reverse: true
    },
    {
      id: 'ai-automation',
      title: 'AI & Intelligent Automation',
      subtitle: 'Transition to Intelligent Ecosystems',
      description: 'By combining AI with RPA, we deliver operational speed, accuracy, and measurable efficiency across your organization.',
      features: ['Gen AI & LLM Solutions', 'Robotic Process Automation (RPA)', 'Predictive Insights & Analytics'],
      img: '/images/ai_automation_card_1777468723019.png',
      reverse: false
    },
    {
      id: 'enterprise-apps',
      title: 'Enterprise Applications',
      subtitle: 'Modernize & Integrate',
      description: 'We help businesses modernize applications, integrate platforms, and improve digital experiences through engineering excellence.',
      features: ['Dynamics 365 & Power Platform', 'Custom Application Development', 'Agile & DevSecOps'],
      img: '/images/enterprise_apps_card_1777468741485.png',
      reverse: true
    },
    {
      id: 'data-intelligence',
      title: 'Data Intelligence',
      subtitle: 'Data as a Strategic Asset',
      description: 'We transform raw information into actionable intelligence that drives informed decision-making and business growth.',
      features: ['Data Engineering & Architecture', 'Competitive Intelligence Dashboards', 'Governance & Compliance'],
      img: '/images/data_intelligence_card_1777468755888.png',
      reverse: false
    },
    {
      id: 'managed-services',
      title: 'Managed IT & Hardware',
      subtitle: 'Proactive Support & Systems',
      description: 'Proactive IT management and enterprise-grade hardware sourced from trusted brands, backed by expert configuration.',
      features: ['Managed IT Support', 'Infrastructure Optimization', 'High Performance Workstations'],
      img: '/images/managed_it_hardware_card_1777468776173.png',
      reverse: true
    },
    {
      id: 'digital-workplace',
      title: 'Digital Workplace Solutions',
      subtitle: 'Modernize Collaboration',
      description: 'Modern workplaces demand collaboration, mobility, and secure access. We equip your team with the tools to work together, anywhere.',
      features: ['Collaboration Platforms', 'Enterprise Content Management', 'Unified Communication'],
      img: '/images/enterprise_apps_card_1777468741485.png',
      reverse: false
    },
    {
      id: 'surveillance',
      title: 'Surveillance & Physical Security',
      subtitle: 'Complete Visibility & Control',
      description: 'Our advanced physical security solutions ensure you have eyes on your infrastructure at all times, integrated with smart access control.',
      features: ['CCTV Design & Installation', 'Access Control Systems', 'Compliance & Maintenance'],
      img: '/images/managed_it_hardware_card_1777468776173.png',
      reverse: true
    },
    {
      id: 'dms',
      title: 'Document Management System',
      subtitle: 'Centralized Visibility',
      description: 'Manage enterprise documents with full control. Reduce paperwork, enhance compliance, and secure access across your organization.',
      features: ['Digital Operations', 'Role-Based Access Control', 'Cloud Database Integration'],
      img: '/images/data_intelligence_card_1777468755888.png',
      reverse: false
    }
  ];

  useEffect(() => {
    // 1. GSAP Pinning for Sidebar - Using a more robust setup
    const st = ScrollTrigger.create({
      trigger: sidebarRef.current,
      start: "top 120px",
      endTrigger: containerRef.current,
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
      invalidateOnRefresh: true,
    });

    // 2. Intersection Observer for Active State
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
      st.kill();
    };
  }, []);

  return (
    <section className="bg-background py-32 overflow-visible transition-colors duration-500" id="nav-section">
      <div className="mx-auto max-w-[1248px] px-5" ref={containerRef}>
        <div className="mb-24 max-w-[800px]">
          <span className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-6 block">End-to-End Solutions</span>
          <h2 className="text-5xl lg:text-7xl font-bold font-serif text-foreground leading-tight tracking-tight">
            Comprehensive <br />
            <span className="text-muted-foreground">Technology Ecosystems</span>
          </h2>
          <p className="text-xl text-muted-foreground mt-8 leading-relaxed max-w-[600px]">
            We bridge the gap between complex infrastructure and seamless operation with expert consulting and precision deployment.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          
          {/* GSAP Pinned Sidebar */}
          <div className="hidden lg:block lg:w-1/4 z-30" ref={sidebarRef}>
             <nav className="flex flex-col gap-1 pr-8 relative">
                {/* Vertical Progress Line Background */}
                <div className="absolute left-0 top-0 w-[2px] h-full bg-border/30 -ml-[2px]"></div>
                
                {items.map((item) => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      // Smooth scroll to the element
                      const element = document.getElementById(item.id);
                      if (element) {
                        const offset = 120;
                        const bodyRect = document.body.getBoundingClientRect().top;
                        const elementRect = element.getBoundingClientRect().top;
                        const elementPosition = elementRect - bodyRect;
                        const offsetPosition = elementPosition - offset;

                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={cn(
                      "pl-8 py-3 text-[11px] font-extrabold uppercase tracking-[0.25em] transition-all relative border-l-2 -ml-[2px] whitespace-nowrap",
                      activeSection === item.id 
                        ? "text-brand-blue border-brand-blue" 
                        : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"
                    )}
                  >
                    {item.title.replace(' Solutions', '').replace(' & Intelligent Automation', '').replace(' & Hardware', '').replace(' System', '')}
                  </a>
                ))}
             </nav>
          </div>
          
          {/* Content Column */}
          <div className="lg:w-3/4 flex flex-col gap-32 lg:gap-48">
            {items.map((item) => (
              <div 
                key={item.id} 
                id={item.id}
                ref={(el) => { sectionRefs.current[item.id] = el; }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-mt-[120px]"
              >
                <div className={cn(
                   "relative group transition-all duration-700",
                   item.reverse ? "lg:order-last" : ""
                )}>
                  <div className="relative rounded-[40px] overflow-hidden shadow-2xl border border-border/50 bg-muted/30 aspect-[4/3] group-hover:shadow-brand-blue/10 transition-all duration-700">
                    <img 
                      loading="lazy" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      src={item.img} 
                      alt={item.title} 
                    />
                  </div>
                  <div className="absolute -inset-4 bg-brand-blue/5 rounded-[48px] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>

                <div className="flex flex-col gap-8">
                  <div>
                    <h5 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-4 leading-tight lg:whitespace-nowrap">
                      {item.title}
                    </h5>
                    <p className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-6 px-3 py-1 bg-brand-blue/5 w-fit rounded-lg">
                      {item.subtitle}
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-4 group/item">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue group-hover/item:scale-150 transition-transform duration-300"></div>
                        <p className="text-foreground/90 font-bold text-sm tracking-tight">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-border/10">
                     <a href="#contact-section" className="group text-brand-blue font-bold flex items-center gap-2 text-sm uppercase tracking-widest transition-all">
                        <span className="border-b border-brand-blue/0 group-hover:border-brand-blue/100 pb-1">Get Technical Details</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-2">
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                     </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
