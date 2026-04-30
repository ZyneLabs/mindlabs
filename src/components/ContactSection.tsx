'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

export default function ContactSection() {
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'loading' | null, message: string }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    setStatus({ 
      type: 'loading', 
      message: 'Sending your message...' 
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.'
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          message: data.errors 
            ? Object.values(data.errors).join(', ') 
            : 'Oops! Something went wrong. Please try again.'
        });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Oops! Network error. Please try again later.'
      });
    }
  };

  return (
    <section className="bg-white py-32" id="contact-section">
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="bg-brand-dark rounded-[48px] overflow-hidden shadow-3xl flex flex-col lg:flex-row border border-white/5">
          {/* Left Panel */}
          <div className="lg:w-2/5 p-10 lg:p-20 bg-brand-blue text-white relative overflow-hidden flex flex-col justify-between min-h-[500px]">
            <div className="absolute top-0 right-0 pointer-events-none opacity-20">
               <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
                 <circle cx="400" cy="0" r="300" stroke="white" strokeWidth="1" />
                 <circle cx="400" cy="0" r="250" stroke="white" strokeWidth="1" strokeDasharray="10 10" />
                 <circle cx="400" cy="0" r="200" stroke="white" strokeWidth="1" />
               </svg>
            </div>
            
            <div className="relative z-10">
              <span className="text-brand-lime font-bold tracking-widest uppercase text-xs mb-6 block">Contact Us</span>
              <h3 className="text-4xl lg:text-5xl font-bold font-serif leading-tight mb-8">
                Build a Stronger, <br />
                <span className="text-brand-lime">Secure Foundation.</span>
              </h3>
              <p className="text-lg opacity-80 leading-relaxed mb-10 max-w-[320px]">
                Build a stronger, smarter, and more secure IT foundation with MindLabs. Connect with us and onboard on a transformational journey!
              </p>
            </div>
            
            <div className="relative z-10 space-y-8">
              <div className="flex gap-5 items-center">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-lime border border-white/10">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60">Call Us</p>
                  <a href="tel:+971042400446" className="text-lg font-bold hover:text-brand-lime transition-colors">+971 04 240 0446</a>
                </div>
              </div>

              <div className="flex gap-5 items-center">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-lime border border-white/10">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60">Email Us</p>
                  <a href="mailto:office@mindlabs-me.com" className="text-lg font-bold hover:text-brand-lime transition-colors">office@mindlabs-me.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel (Form) */}
          <div className="lg:w-3/5 p-10 lg:p-20 bg-[#15152a]">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">First Name</label>
                  <input type="text" name="vorname" className="w-full bg-brand-dark/50 border border-white/10 text-white p-4 rounded-2xl focus:outline-none focus:border-brand-blue transition-all" placeholder="John" required />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Last Name</label>
                  <input type="text" name="nachname" className="w-full bg-brand-dark/50 border border-white/10 text-white p-4 rounded-2xl focus:outline-none focus:border-brand-blue transition-all" placeholder="Doe" required />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input type="email" name="mail" className="w-full bg-brand-dark/50 border border-white/10 text-white p-4 rounded-2xl focus:outline-none focus:border-brand-blue transition-all" placeholder="john@company.com" required />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Subject</label>
                  <select name="wie" className="w-full bg-brand-dark/50 border border-white/10 text-white p-4 rounded-2xl focus:outline-none focus:border-brand-blue transition-all appearance-none cursor-pointer" required>
                    <option value="">Select a topic</option>
                    <option value="Demo">Request a Demo</option>
                    <option value="Information">General Inquiry</option>
                    <option value="Support">Support</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">How can we help?</label>
                <textarea 
                  name="nachricht" 
                  rows={4}
                  className="w-full bg-brand-dark/50 border border-white/10 text-white p-6 rounded-3xl focus:outline-none focus:border-brand-blue transition-all resize-none" 
                  placeholder="Tell us about your project..."
                  required 
                ></textarea>
              </div>
              
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-4">
                <p className="text-xs text-gray-400 max-w-[300px]">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
                <button 
                  type="submit" 
                  className={cn(
                    "group bg-brand-lime text-brand-dark px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-lime/20 disabled:opacity-50 whitespace-nowrap",
                    status.type === 'loading' && "opacity-50 cursor-not-allowed"
                  )}
                  disabled={status.type === 'loading'}
                >
                  {status.type === 'loading' ? 'Sending...' : 'Send Message'}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1.5">
                    <path d="M5 12h14m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              
              {status.type && status.type !== 'loading' && (
                <div className={cn(
                  'p-6 rounded-2xl text-center font-bold text-sm animate-in fade-in slide-in-from-bottom-2 duration-300',
                  status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                )}>
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
