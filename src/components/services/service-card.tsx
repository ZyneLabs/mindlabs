import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Service } from '@/core/types';
import { cn } from '@/core/lib/utils';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <Link 
      href={`/services/${service.slug}`}
      className={cn(
        "group relative rounded-[2rem] overflow-hidden transition-all duration-700 h-[500px] lg:h-[550px] border border-white/10",
        index === 0 ? "lg:col-span-8" : 
        index === 1 ? "lg:col-span-4" :
        index % 3 === 0 ? "lg:col-span-4" : 
        "lg:col-span-4"
      )}
    >
      {/* Background Image with Fixed Rounded Corners */}
      <div className="absolute inset-0 z-0 rounded-[2rem] overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/90 to-transparent"></div>
      </div>

      {/* Content Layer */}
      <div className="relative h-full p-10 flex flex-col z-10 justify-between">
        <div>
          <div className="flex items-end justify-end mb-10 w-full">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/40 group-hover:border-brand-lime group-hover:text-brand-lime transition-all duration-500 backdrop-blur-md">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>

          <h3 className={cn(
            "font-bold text-white mb-6 tracking-tight leading-[1.05]",
            index === 0 ? "text-5xl lg:text-8xl" : "text-3xl lg:text-4xl"
          )}>
            {service.title}
          </h3>
          
          <p className="text-gray-400 text-lg lg:text-xl leading-relaxed max-w-[500px] group-hover:text-gray-200 transition-colors">
            {service.description}
          </p>
        </div>

        <div className="mt-auto pt-3">
          <ul className="flex flex-wrap gap-3 overflow-hidden max-h-[48px] group-hover:max-h-[300px] transition-all duration-700 ease-in-out">
            {service.features.slice(0, 4).map((feature, i) => (
              <li key={i} className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 border border-white/10 px-4 py-2 rounded-full group-hover:text-brand-lime group-hover:border-brand-lime/30 transition-all bg-white/5">
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-4 text-brand-lime font-bold uppercase tracking-[0.25em] text-[10px]">
            <span className="w-10 h-[1px] bg-brand-lime/20 group-hover:w-24 transition-all duration-700"></span>
            <span>Explore Detail</span>
          </div>
        </div>
      </div>
      
      {/* Hover Glow & Border Enhancement */}
      <div className="absolute inset-0 bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none group-hover:shadow-[inset_0_0_100px_rgba(37,103,232,0.1)]"></div>
    </Link>
  );
}
