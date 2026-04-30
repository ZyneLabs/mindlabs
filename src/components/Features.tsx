"use client";

import React from "react";
import { cn } from '@/lib/utils';

const FeatureCard = ({ title, description, imgSrc, className }: { title: string, description: string, imgSrc: string, className?: string }) => (
  <div className={cn(
    "group relative rounded-[40px] overflow-hidden border border-white/10 bg-[#15152a] p-8 lg:p-10 transition-all duration-700 hover:border-brand-blue/50 hover:shadow-[0_20px_50px_rgba(37,103,232,0.1)]",
    className
  )}>
    {/* Animated Background Gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
    
    <div className="relative z-10 flex flex-col h-full justify-between">
      <div className="mb-12">
        <div className="w-12 h-1.5 bg-brand-lime mb-8 rounded-full"></div>
        <h5 className="text-2xl lg:text-3xl font-bold font-serif text-white mb-6 leading-tight tracking-tight">
          {title}
        </h5>
        <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-300 transition-colors">
          {description}
        </p>
      </div>

      <div className="relative h-48 lg:h-56 mt-4 rounded-3xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
        <img
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          src={imgSrc}
          alt={title}
        />
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#15152a] via-transparent to-transparent"></div>
      </div>
    </div>
  </div>
);

export default function Features() {
  const features = [
    {
      title: "Government Sector",
      description: "Supporting public entities with high-security compliant digital ecosystems and secure data governance.",
      imgSrc: "/images/govt_public_sector_industry_new_1777473095832.png",
      className: "lg:col-span-2"
    },
    {
      title: "Banking & Finance",
      description: "Resilient frameworks designed for the high-stakes modern financial landscape.",
      imgSrc: "/images/banking_finance_industry_new_1777473114043.png"
    },
    {
      title: "Corporate Enterprises",
      description: "Scalable IT infrastructure and cloud solutions for sustainable organizational growth.",
      imgSrc: "/images/corporate_enterprises_industry_1777472956655.png"
    },
    {
      title: "Retail & eCommerce",
      description: "Empowering modern retail brands with intelligent automation and customer insights.",
      imgSrc: "/images/retail_ecommerce_industry_new_1777472979277.png",
      className: "lg:col-span-2"
    },
    {
      title: "Healthcare & Edu",
      description: "Future-ready technology ecosystems for modern learning and clinical operations.",
      imgSrc: "/images/healthcare_education_industry_1777472995743.png",
      className: "lg:col-span-2"
    }
  ];

  return (
    <section className="bg-brand-dark py-32 lg:py-48" id="features">
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="max-w-[800px]">
            <span className="text-brand-lime font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Our Impact</span>
            <h3 className="text-5xl lg:text-7xl font-bold font-serif text-white leading-[1.1] tracking-tight">
              Industries We Drive <br />
              With <span className="text-brand-lime">Innovation.</span>
            </h3>
          </div>
          <div className="lg:pb-4 border-l border-white/10 pl-8">
            <p className="text-xl text-gray-400 max-w-[380px] leading-relaxed">
              We support diverse industries with tailored IT and cybersecurity solutions that address regulatory frameworks, operational demands, and digital transformation goals.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
