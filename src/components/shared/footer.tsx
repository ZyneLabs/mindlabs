"use client";

import React from "react";
import Link from "next/link";

const Logo = () => (
  <img
    src="/logo.png"
    alt="MindLabs Logo"
    width="180"
    height="auto"
    className="block max-w-full h-auto brightness-0 invert"
  />
);

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-16 lg:py-24 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 right-0 w-1/2 h-full bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          <div className="max-w-[400px]">
            <Link href="/" className="inline-block transition-transform hover:scale-105">
              <Logo />
            </Link>
            <p className="text-base text-gray-400 leading-relaxed mt-8">
              Architecting secure, scalable, and high-performance IT ecosystems that empower organizations to operate smarter and safer in a digital-first world.
            </p>
            <div className="mt-10 flex flex-col gap-4">
              <a href="mailto:office@mindlabs-me.com" className="text-brand-lime font-bold hover:underline">office@mindlabs-me.com</a>
              <a href="tel:+971042400446" className="text-white hover:text-brand-lime transition-colors">+971 04 240 0446</a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-24">
            <div>
              <h4 className="text-white font-bold mb-8 text-lg tracking-tight">Expertise</h4>
              <ul className="flex flex-col gap-4">
                <li><Link href="/services" className="text-gray-400 hover:text-brand-lime transition-colors">Solutions</Link></li>
                <li><Link href="/#features" className="text-gray-400 hover:text-brand-lime transition-colors">Industries</Link></li>
                <li><Link href="/#about-section" className="text-gray-400 hover:text-brand-lime transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 text-lg tracking-tight">Support</h4>
              <ul className="flex flex-col gap-4">
                <li><Link href="/contact" className="text-gray-400 hover:text-brand-lime transition-colors">Get in Touch</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-brand-lime transition-colors">Support Portal</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-brand-lime transition-colors">Request Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 text-lg tracking-tight">Legal</h4>
              <ul className="flex flex-col gap-4">
                <li><a href="#" className="text-gray-400 hover:text-brand-lime transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-brand-lime transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-brand-lime transition-colors">Data Security</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-gray-500 font-medium">
            © {new Date().getFullYear()} MindLabs Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-brand-lime rounded-full animate-pulse"></span>
            <p className="text-sm text-gray-400 font-bold tracking-widest uppercase">
              Secure by Design
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
