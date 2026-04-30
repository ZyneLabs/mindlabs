
export default function ServiceHero() {
  return (
    <div className="max-w-[800px] mb-24 reveal">
      <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full mb-8">
        <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">Our Services</span>
      </div>
      
      <h1 className="text-5xl lg:text-8xl font-bold font-serif leading-[1.1] text-white mb-10">
        Future-Proof <br />
        <span className="text-brand-blue">IT Ecosystems.</span>
      </h1>
      
      <p className="text-xl lg:text-2xl text-gray-400 font-medium leading-relaxed max-w-[650px]">
        We design, build, and manage complex technology environments that empower modern enterprises to scale with confidence.
      </p>
    </div>
  );
}
