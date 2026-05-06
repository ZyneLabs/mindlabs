"use client";

import { INDUSTRIES } from "@/core/constants";
import { Card, CardContent } from "@/components/ui";
import { cn } from "@/core/lib/utils";

const FeatureCard = ({ title, description, image, className }: { title: string, description: string, image: string, className?: string }) => (
  <Card className={cn(
    "group relative rounded-[2rem] overflow-hidden border-border/10 bg-background p-0 transition-all duration-700 hover:border-brand-blue/50 hover:shadow-[0_20px_50px_rgba(37,103,232,0.1)] ring-0 shadow-sm",
    className
  )}>
    <CardContent className="p-8 lg:p-10 relative z-10 flex flex-col h-full justify-between">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="mb-12">
          <div className="w-12 h-1.5 bg-brand-lime mb-8 rounded-full"></div>
          <h5 className="text-2xl lg:text-3xl font-bold font-serif text-foreground mb-6 leading-tight tracking-tight">
            {title}
          </h5>
          <p className="text-muted-foreground text-lg leading-relaxed group-hover:text-foreground transition-colors">
            {description}
          </p>
        </div>

        <div className="relative h-48 lg:h-56 mt-4 rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
          <img
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            src={image}
            alt={title}
          />
          {/* Subtle Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function Features() {
  return (
    <section className="bg-muted py-16 lg:py-24 transition-colors duration-500" id="features">
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="max-w-[800px]">
            <span className="text-brand-lime font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Our Impact</span>
            <h3 className="text-4xl lg:text-7xl font-bold font-serif text-foreground leading-[1.1] tracking-tight">
              Industries We Drive <br />
              With <span className="text-brand-lime">Innovation</span>
            </h3>
          </div>
          <div className="lg:pb-4 border-l border-border/10 pl-8">
            <p className="text-xl text-muted-foreground max-w-[380px] leading-relaxed">
              We support diverse industries with tailored IT and cybersecurity solutions that address regulatory frameworks, operational demands, and digital transformation goals.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((industry, index) => (
            <FeatureCard 
              key={index} 
              {...industry} 
              className={cn(
                (index === 0 || index === 3 || index === 4) && "lg:col-span-1",
                index === 0 && "lg:col-span-2"
              )} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
