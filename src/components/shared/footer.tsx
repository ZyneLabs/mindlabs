"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { cn } from "@/core/lib/utils";

const Logo = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-[180px] h-[40px]" />; // Placeholder
  }

  return (
    <img
      src="/logo.png"
      alt="MindLabs Logo"
      width="180"
      height="auto"
      className={cn(
        "block max-w-full h-auto transition-all duration-500",
        resolvedTheme === "dark"
          ? "brightness-0 invert group-hover:brightness-100 group-hover:invert-0"
          : "brightness-0 invert-0 group-hover:brightness-100 group-hover:invert-0",
      )}
    />
  );
};

export default function Footer() {
  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      const elem = document.querySelector(hash);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `/${hash}`);
      }
    }
  };

  return (
    <footer className="py-16 lg:py-24 transition-colors duration-500 overflow-visible relative z-[5] bg-muted" >
      {/* Dot field texture */}
      <div className="dot-grid-overlay" />
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 right-0 w-1/2 h-full bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
          <div className="max-w-[400px]">
            <Link
              href="/"
              className="inline-block transition-transform hover:scale-105 group"
            >
              <Logo />
            </Link>
            <p className="text-base text-muted-foreground leading-relaxed mt-8">
              Architecting secure, scalable, and high-performance IT ecosystems
              that empower organizations to operate smarter and safer in a
              digital-first world.
            </p>
            <div className="mt-10 flex flex-col gap-4">
              <a
                href="mailto:info@mindlabs-me.com"
                className="text-brand-lime font-bold hover:underline"
              >
                info@mindlabs-me.com
              </a>
              <a
                href="tel:+971506582200"
                className="text-foreground hover:text-brand-lime transition-colors"
              >
                +971 50 658 2200
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-24">
            <div>
              <h4 className="text-foreground font-bold mb-8 text-lg tracking-tight">
                Expertise
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link
                    href="/services"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/industries"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Industries
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#about-section"
                    onClick={(e) => handleHashClick(e, "#about-section")}
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-foreground font-bold mb-8 text-lg tracking-tight">
                Support
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Get in Touch
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Support Portal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Request Demo
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-foreground font-bold mb-8 text-lg tracking-tight">
                Legal
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-brand-lime transition-colors"
                  >
                    Data Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-muted-foreground font-medium">
            © {new Date().getFullYear()} MindLabs Technologies. All rights
            reserved.
          </p>
         {/*  <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-brand-lime rounded-full animate-pulse"></span>
            <p className="text-sm text-muted-foreground font-bold tracking-widest uppercase">
              Secure by Design
            </p>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
