"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Logo = ({ isDark }: { isDark: boolean }) => (
  <div
    className={cn(
      "transition-all duration-500",
      isDark ? "brightness-0 invert-0" : "brightness-0 invert",
    )}
  >
    <img
      src="/logo.png"
      alt="MindLabs Logo"
      width="180"
      height="auto"
      className="block max-w-full h-auto"
    />
  </div>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? "hidden" : "auto";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/#features" },
    { name: "About Us", href: "/#about-section" },
  ];

  return (
    <header
      className={cn(
        "fixed w-full z-[100] transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-2xl py-2"
          : "bg-transparent py-5 lg:py-8",
      )}
    >
      <div className="mx-auto max-w-[1248px] px-5">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex-shrink-0 transition-transform duration-300 hover:scale-105"
          >
            <Logo isDark={isScrolled} />
          </Link>

          <ul className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={cn(
                    "font-bold text-[15px] tracking-widest uppercase transition-all duration-300 relative group",
                    isScrolled
                      ? "text-brand-dark"
                      : "text-white/80 hover:text-white",
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      "absolute -bottom-2 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full",
                      isScrolled ? "bg-brand-blue" : "bg-brand-lime",
                    )}
                  ></span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <div className="hidden sm:block">
              <Link
                href="/contact"
                className={cn(
                  "px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase flex items-center gap-2 transition-all duration-500 shadow-xl",
                  isScrolled
                    ? "bg-brand-blue text-white hover:bg-brand-dark shadow-brand-blue/20"
                    : "bg-brand-lime text-brand-dark hover:bg-white shadow-brand-lime/20",
                )}
              >
                Get in Touch
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </Link>
            </div>

            <button
              className={cn(
                "lg:hidden w-12 h-12 flex items-center justify-center rounded-full relative z-[110] transition-all duration-300",
                isScrolled ? "bg-brand-blue" : "bg-brand-lime",
              )}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-[14px] relative">
                <span
                  className={cn(
                    "absolute left-0 w-full h-0.5 transition-all duration-300",
                    isMenuOpen
                      ? "top-1.5 rotate-[-45deg] bg-white"
                      : cn("top-0", isScrolled ? "bg-white" : "bg-brand-dark"),
                  )}
                ></span>
                <span
                  className={cn(
                    "absolute left-0 top-1.5 w-full h-0.5 transition-all duration-300",
                    isScrolled ? "bg-white" : "bg-brand-dark",
                    isMenuOpen && "scale-0 opacity-0",
                  )}
                ></span>
                <span
                  className={cn(
                    "absolute left-0 w-full h-0.5 transition-all duration-300",
                    isMenuOpen
                      ? "bottom-1.5 rotate-[45deg] bg-white"
                      : cn(
                          "bottom-0",
                          isScrolled ? "bg-white" : "bg-brand-dark",
                        ),
                  )}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed top-0 left-0 w-full h-full bg-brand-dark z-[101] transition-all duration-500 ease-in-out lg:hidden overflow-hidden flex flex-col",
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible",
        )}
      >
        <div className="flex-1 flex flex-col justify-center items-center p-10">
          <ul className="flex flex-col gap-10 items-center text-center">
            {navLinks.map((link, i) => (
              <li
                key={link.name}
                className={cn(
                  "transition-all duration-500 delay-[" + i * 100 + "ms]",
                  isMenuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0",
                )}
              >
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="text-white text-5xl font-bold hover:text-brand-lime transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li
              className={cn(
                "mt-10 transition-all duration-500 delay-400",
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0",
              )}
            >
              <Link
                href="/contact"
                onClick={closeMenu}
                className="bg-brand-lime text-brand-dark px-14 py-6 rounded-full font-bold text-2xl hover:bg-white transition-all duration-300 shadow-2xl"
              >
                Get in Touch
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Bottom Info */}
        <div
          className={cn(
            "p-10 border-t border-white/5 text-center transition-all duration-500 delay-500",
            isMenuOpen ? "opacity-100" : "opacity-0",
          )}
        >
          <p className="text-gray-500 text-sm tracking-widest uppercase">
            info@mindlabs.com
          </p>
        </div>
      </div>
    </header>
  );
}
