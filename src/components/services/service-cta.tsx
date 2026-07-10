import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui';

export default function ServiceCTA() {
  return (
    <div className="mt-32 px-5 reveal">
      <div className="mx-auto max-w-[1248px] bg-gradient-to-br from-brand-blue/20 to-brand-yellow-faint rounded-[2rem] p-12 lg:p-20 text-center relative overflow-hidden border border-border shadow-2xl transition-colors duration-500">
        <div className="relative z-10">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">Not sure what you need?</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-[600px] mx-auto leading-relaxed">
            Our technology consultants can help you map out a strategy that aligns with your business objectives.
          </p>
          <Button asChild className="btn-primary text-lg h-auto px-12 py-6 rounded-full group">
            <Link href="/contact">
              Consult With Us
              <ArrowUpRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Button>
        </div>
        
        {/* Background decorative item */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-blue opacity-10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
