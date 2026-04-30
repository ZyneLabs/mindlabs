"use client";

import React from "react";
import Link from "next/link";

const Logo = () => (
  <img
    src="/logo.png"
    alt="MindLabs Logo"
    width="180"
    height="auto"
    className="block max-w-full h-auto"
  />
);

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-16 border-t border-white/5">
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          <div className="max-w-[400px]">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mt-6">
              Design and deliver secure, scalable, and high-performance IT
              ecosystems for organizations to operate smarter and safer.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-20">
            <div>
              <h4 className="text-white font-bold mb-6 text-base">Explore</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link
                    href="/services"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#features"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Industries
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-base">Company</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link
                    href="/#about-section"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Partners
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-base">Legal</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-brand-lime transition-colors text-sm"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} MindLabs Technologies. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-600 italic">
            MindLabs: Powering Secure & Scalable Enterprises
          </p>
          <div className="flex gap-4">{/* Social links if any */}</div>
        </div>
      </div>
    </footer>
  );
}
