import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui';

export default function IndustryCTA() {
  return (
    <div className="mt-32 px-5 reveal">
      <div className="mx-auto max-w-[1248px] bg-gradient-to-br from-brand-lime/15 to-brand-yellow-faint rounded-[2rem] p-12 lg:p-20 text-center relative overflow-hidden border border-border shadow-2xl transition-colors duration-500">
        <div className="relative z-10">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">Don&apos;t see your industry?</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-[600px] mx-auto leading-relaxed">
            We work with organisations across a wide range of sectors. Our consultants can design a tailored technology strategy for your unique operational environment.
          </p>
          <Button asChild className="btn-primary text-lg h-auto px-12 py-6 rounded-full group">
            <Link href="/contact">
              Talk to a Consultant
              <ArrowUpRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Button>
        </div>

        {/* Background decorative item */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-lime opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand-blue opacity-5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
