'use client';

import React, { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Logo = () => (
  <img src="/logo.png" alt="MindLabs Logo" width="220" height="auto" style={{ display: 'block', maxWidth: '100%', height: 'auto' }} />
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.classList.add('_lock');
    } else {
      document.body.classList.remove('_lock');
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('_lock');
  };

  return (
    <header className={cn('header-wrapper', isScrolled && 'scrolled')}>
      <div className="container !bg-white">
        <div className="header">
          <a href="#" className="header__logo">
            <Logo />
          </a>
          
          <ul className="header__menu--desktop">
            <li><a href="#" className="header__menu-link anchor !text-black">Home</a></li>
            <li><a href="#nav-section" className="header__menu-link anchor !text-black">Solutions</a></li>
            <li><a href="#features" className="header__menu-link anchor !text-black">Industries</a></li>
            <li><a href="#about-section" className="header__menu-link anchor !text-black">About Us</a></li>
          </ul>

          <div className="header__actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="header__menu--desktop">
               <a href="#contact-section" className="button anchor">
                Get in Touch
                <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
                  <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
                </svg>
              </a>
            </div>

            <div className="icon-menu-wrapper !flex md:!hidden !bg-[#d7e866] !rounded-full" onClick={toggleMenu}>
              <div className={cn('icon-menu', isMenuOpen && 'active')}>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <nav className={cn('menu__body', isMenuOpen && '_active')}>
        <ul className={cn('header__menu', isMenuOpen && 'active')}>
           <li style={{ position: 'absolute', top: 0, right: 0 }}>
             <svg width="270" height="272" viewBox="0 0 270 272" fill="none">
                <path opacity="0.05" d="M249.304 169.875H205.777C194.362 169.875 185.081 160.614 185.081 149.172V105.629C185.081 94.2101 175.824 84.926 164.385 84.926H120.858C109.443 84.926 100.162 75.6652 100.162 64.2225V20.7035C100.162 9.28407 90.9049 0 79.4664 0H0V0.742725C8.7935 3.13337 15.29 11.1409 15.29 20.7035V64.2458C15.29 75.6652 24.5476 84.9492 35.9861 84.9492H79.5128C90.9281 84.9492 100.209 94.2101 100.209 105.653V149.195C100.209 160.614 109.466 169.898 120.905 169.898H164.432C175.847 169.898 185.128 179.159 185.128 190.602V234.144C185.128 245.564 194.385 254.848 205.824 254.848H249.35C259.582 254.848 268.051 262.275 269.722 272.046H270.046V190.625C270.046 179.206 260.789 169.922 249.35 169.922L249.304 169.875Z" fill="white"></path>
             </svg>
           </li>
           <li><a href="#" onClick={closeMenu} className="header__menu-link anchor">Home</a></li>
           <li><a href="#nav-section" onClick={closeMenu} className="header__menu-link anchor">Solutions</a></li>
           <li><a href="#features" onClick={closeMenu} className="header__menu-link anchor">Industries</a></li>
           <li><a href="#about-section" onClick={closeMenu} className="header__menu-link anchor">About Us</a></li>
           <li><a href="#contact-section" onClick={closeMenu} className="header__menu-link anchor">Contact</a></li>
           <li>
     
              <div className="header__actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          

           
          </div>
           </li>


        </ul>
      </nav>
    </header>
  );
}
