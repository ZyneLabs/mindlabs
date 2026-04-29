'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/lib/LanguageContext';
import { flags, Language } from '@/lib/translations';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Logo = ({ color = '#ffffff' }: { color?: string }) => (
  <svg id="Ebene_1" xmlns="http://www.w3.org/2000/svg" version="1.1" width="220" height="96" viewBox="0 0 1191 268.2">
    <defs>
      <style>{`.st0{fill:#d7e866}.st1{fill:${color}}.st2{fill:#2567e8}`}</style>
    </defs>
    <path className="st2" d="M142.4,142.4c-5.3-5.3-12.5-8.3-19.9-8.3h-36.1s-5.2,0-5.2,0c-7.8,0-14.1-6.3-14.1-14.1v-38.9c0-7.8-6.3-14.1-14.1-14.1H14.1c-7.8,0-14.1,6.3-14.1,14.1v105.9c0,7.8,6.3,14.1,14.1,14.1h105.9c7.8,0,14.1,6.3,14.1,14.1v38.9c0,7.8,6.3,14.1,14.1,14.1h38.9c7.8,0,14.1-6.3,14.1-14.1v-41.3c0-7.5-3-14.6-8.3-19.9l-50.5-50.5Z"></path>
    <path className="st0" d="M187.1,67.1h-38.9c-7.8,0-14.1-6.3-14.1-14.1V14.1c0-7.8-6.3-14.1-14.1-14.1h-38.9c-7.8,0-14.1,6.3-14.1,14.1v38.9c0,7.8,6.3,14.1,14.1,14.1h38.9c7.8,0,14.1,6.3,14.1,14.1v38.9c0,7.8,6.3,14.1,14.1,14.1h38.8c7.8,0,14.1-6.3,14.1-14.1v-38.8c0-7.8-6.3-14.1-14.1-14.1Z"></path>
    <g>
      <path className="st1" d="M369,138.6c4.5-6.6,6.7-14.8,6.7-24.7v-2.9c0-10-2.2-18.4-6.6-25-4.4-6.6-10.7-11.6-18.9-15-8.2-3.4-17.9-5.1-29-5.1h-52.7v121.1c0,7.8,6.3,14.2,14.2,14.2h16v-43h22l29.3,43h34.9l-34.3-48c8-3.2,14.2-8.1,18.6-14.5ZM298.5,91.5h25c4.4,0,8.2.9,11.5,2.7,3.2,1.8,5.8,4.3,7.5,7.5,1.8,3.2,2.7,7,2.7,11.3s-.9,8.1-2.7,11.3c-1.8,3.2-4.3,5.8-7.5,7.5-3.2,1.8-7.1,2.7-11.5,2.7h-25v-43Z"></path>
      <path className="st1" d="M434.1,67l-44.3,134.2h30.1l10.6-33.3h56l10.9,33.3h31.2l-45.9-134.2h-48.7ZM438.6,142.9l16.4-51.3h6.7l16.8,51.3h-39.9Z"></path>
      <path className="st1" d="M614.9,169.8c-6.4,4.5-14.3,6.8-23.6,6.8s-11.6-1-16.4-3c-4.8-2-8.8-5-12-8.8-3.2-3.9-5.7-8.4-7.4-13.6-1.7-5.2-2.5-10.9-2.5-17.2s.8-12.2,2.5-17.4c1.7-5.2,4-9.7,7.2-13.5,3.1-3.8,7-6.7,11.7-8.8,4.7-2.1,10-3.1,16-3.1s11.4,1,16.3,3.1c4.8,2.1,8.8,5,11.9,8.8,3.1,3.8,5,8.4,5.9,13.8h30.3c-1-10.8-4.3-20.2-9.8-28.2-5.6-8-13-14.3-22.3-18.8-9.3-4.5-20-6.8-32.2-6.8s-21.7,2-30.2,6c-8.5,4-15.6,9.3-21.1,15.9-5.6,6.6-9.7,14-12.4,22.1-2.7,8.1-4,16.4-4,24.7v4c0,7.6,1.3,15.4,4,23.4,2.6,8,6.7,15.5,12.2,22.4,5.5,6.9,12.6,12.5,21.3,16.7,8.7,4.2,19.1,6.3,31.2,6.3s24-2.4,33.4-7.3c9.4-4.8,16.8-11.3,22.2-19.5,5.5-8.1,8.7-17.1,9.8-26.9h-30.1c-1.3,8-5.2,14.2-11.7,18.7Z"></path>
      <path className="st1" d="M790.8,84.9c-6-6.6-13.5-11.9-22.4-15.9-8.9-4-19.3-6-31.1-6s-22.1,2-31.1,6c-8.9,4-16.4,9.3-22.4,15.9-6,6.6-10.5,14-13.5,22.1-3,8.1-4.5,16.4-4.5,24.7v4c0,7.5,1.4,15.3,4.3,23.3,2.9,8.1,7.3,15.6,13.1,22.5,5.9,6.9,13.3,12.5,22.3,16.7,9,4.2,19.6,6.3,31.7,6.3s22.7-2.1,31.7-6.3c9-4.2,16.4-9.8,22.3-16.7,5.9-6.9,10.3-14.4,13.2-22.5s4.4-15.9,4.4-23.3v-4c0-8.3-1.5-16.6-4.6-24.7-3.1-8.1-7.6-15.5-13.6-22.1ZM775.8,150.5c-1.8,5.1-4.6,9.7-8.2,13.6-3.6,3.9-8,7-13,9.2-5.1,2.2-10.8,3.3-17.2,3.3s-12.1-1.1-17.1-3.3c-5-2.2-9.3-5.3-13-9.2-3.6-3.9-6.3-8.5-8.2-13.6-1.8-5.1-2.8-10.7-2.8-16.5s.9-12,2.8-17.2c1.8-5.2,4.6-9.7,8.2-13.6,3.6-3.9,7.9-6.8,13-8.9,5-2.1,10.7-3.1,17.1-3.1s12.1,1,17.1,3.1c5,2.1,9.3,5.1,13,8.9,3.6,3.9,6.4,8.4,8.3,13.6,1.9,5.2,2.8,10.9,2.8,17.2s-.9,11.4-2.8,16.5Z"></path>
      <path className="st1" d="M923.4,81.2v95.5h-2.6l-50.5-109.7h-49.4v120c0,7.8,6.3,14.2,14.2,14.2h13.8v-109.7h2.6l50.5,109.7h49.8V67h-14.1c-7.8,0-14.2,6.3-14.2,14.2Z"></path>
    </g>
    <g>
      <g>
        <path className="st2" d="M1017.8,94.1c-2.5-1.1-5.2-1.8-8.3-2.1l17.7-10.7v-14.2h-45.4v14.3h24.3l.8,1.4-18,11.1,7.4,12.3c1-.8,2.1-1.5,3.4-2.1,1.3-.5,2.9-.8,4.6-.8,3,0,5.3.8,6.8,2.4,1.6,1.6,2.4,3.6,2.4,6.1s-.4,3.1-1.1,4.3c-.7,1.3-1.8,2.3-3.1,3-1.4.7-3,1.1-5,1.1-2.9,0-5.2-.7-6.8-2.2-1.6-1.5-2.4-3.4-2.4-5.7h-16.1c0,4.2,1,7.9,3.1,11.1,2.1,3.2,5,5.8,8.8,7.7,3.8,1.9,8.3,2.8,13.4,2.8s9.7-.9,13.4-2.7c3.8-1.8,6.7-4.3,8.8-7.5,2.1-3.2,3.1-6.8,3.1-10.9v-1.1c0-4.2-1-7.8-3.1-10.8-2.1-3-5-5.3-8.7-6.9Z"></path>
        <path className="st2" d="M1078.6,90.8c-3.4-1.8-7.3-2.7-11.9-2.7s-7.6.7-10.7,2.2c-2.5,1.2-4.6,2.9-6.2,5.1.2-2.4.7-4.5,1.3-6.3,1-2.9,2.9-5.1,5.5-6.5,2.6-1.4,6.2-2.1,10.8-2.1s4.8,0,7.2.2c2.4.1,4.6.3,6.6.5v-13.9c-2-.2-4.2-.4-6.5-.5-2.3-.1-4.6-.2-6.8-.2-11.1,0-19.5,2.7-25.2,8.2-5.7,5.5-8.5,13.7-8.5,24.8v3.6c0,4.3.5,8.4,1.7,12.2,1.1,3.8,2.8,7.1,5.1,10,2.3,2.9,5.2,5.1,8.8,6.7,3.5,1.6,7.7,2.4,12.6,2.4s10-1,14-2.9c4.1-2,7.2-4.7,9.5-8.4,2.3-3.6,3.4-7.8,3.4-12.7s-.9-8.4-2.8-11.7c-1.8-3.3-4.5-5.8-7.8-7.6ZM1071.7,115.7c-.9,1.5-2.2,2.7-3.9,3.5-1.7.8-3.7,1.3-6.1,1.3s-4.5-.4-6.2-1.3c-1.7-.8-3-2-3.9-3.5-.9-1.5-1.3-3.2-1.3-5.2s.5-4.1,1.6-5.6c1.1-1.5,2.5-2.5,4.3-3.3,1.8-.7,3.7-1.1,5.8-1.1s4.3.4,6,1.3c1.7.8,2.9,2,3.8,3.4.9,1.5,1.3,3.2,1.3,5.2s-.5,3.7-1.4,5.2Z"></path>
        <path className="st2" d="M1149.3,80.9c-2.1-4.8-5.4-8.7-9.8-11.5s-9.9-4.3-16.7-4.3-12.3,1.4-16.7,4.3c-4.4,2.9-7.7,6.7-9.8,11.5-2.1,4.8-3.2,10.2-3.2,16.2v5.2c0,4.2.6,8.3,1.7,12.1,1.1,3.8,2.9,7.2,5.3,10.2,2.4,2.9,5.5,5.3,9.2,7,3.8,1.7,8.3,2.5,13.6,2.5s9.8-.8,13.6-2.5c3.8-1.7,6.8-4,9.2-7s4.1-6.3,5.2-10.2c1.1-3.8,1.7-7.9,1.7-12.1v-5.2c0-6-1.1-11.3-3.2-16.2ZM1132.7,114c-2.1,3.1-5.4,4.6-9.8,4.6s-7.7-1.6-9.9-4.7c-2.2-3.1-3.3-7.9-3.3-14.4s1.1-11.6,3.3-14.6c2.2-3,5.5-4.5,9.8-4.5s7.5,1.5,9.7,4.5c2.2,3,3.3,7.9,3.3,14.8s-1.1,11.2-3.2,14.3Z"></path>
      </g>
      <path className="st2" d="M1189.1,78.4c-.8-2-1.9-3.8-3.4-5.4-1.5-1.6-3.3-2.9-5.5-3.9-2.2-1-4.7-1.4-7.5-1.4s-5.3.5-7.5,1.4c-2.2,1-4,2.3-5.5,3.9-1.5,1.6-2.6,3.4-3.4,5.4-.8,2-1.1,4-1.1,6.1v1c0,2,.4,4,1.1,6,.7,2,1.8,3.8,3.3,5.5,1.5,1.7,3.3,3,5.5,4,2.2,1,4.7,1.5,7.6,1.5s5.4-.5,7.6-1.5c2.2-1,4-2.3,5.5-4,1.5-1.7,2.6-3.5,3.3-5.5.7-2,1.1-4,1.1-6v-1c0-2.1-.4-4.1-1.1-6.1ZM1185.1,92.2c-1.2,2.1-2.8,3.9-4.9,5.2-2.1,1.3-4.6,1.9-7.4,1.9s-5.3-.6-7.4-1.9c-2.1-1.3-3.7-3-4.9-5.2s-1.7-4.5-1.7-7.1.6-5.1,1.7-7.3c1.2-2.1,2.8-3.8,4.9-5.1,2.1-1.2,4.6-1.9,7.4-1.9s5.3.6,7.4,1.9c2.1,1.2,3.7,2.9,4.9,5.1,1.2,2.1,1.7,4.6,1.7,7.3s-.6,5-1.7,7.1Z"></path>
      <path className="st2" d="M1172.9,102.5c-3.6,0-6.7-.8-9.4-2.4-2.7-1.6-4.9-3.7-6.4-6.4-1.5-2.7-2.3-5.6-2.3-8.9s.8-6.2,2.3-8.9c1.5-2.6,3.6-4.8,6.4-6.4,2.7-1.6,5.9-2.4,9.4-2.4s6.8.8,9.5,2.4c2.7,1.6,4.8,3.7,6.3,6.4,1.5,2.6,2.3,5.6,2.3,8.9s-.8,6.2-2.3,8.9c-1.5,2.7-3.6,4.8-6.3,6.4-2.7,1.6-5.9,2.4-9.5,2.4ZM1172.9,91.3c2,0,3.5-.6,4.6-1.9,1.1-1.2,1.7-2.8,1.7-4.6s-.6-3.4-1.7-4.6c-1.1-1.2-2.7-1.8-4.6-1.8s-3.5.6-4.6,1.8c-1.1,1.2-1.7,2.7-1.7,4.6s.6,3.4,1.7,4.6,2.7,1.9,4.6,1.9Z"></path>
    </g>
  </svg>
);

export default function Header() {
  const { language, setLanguage, t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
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

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
    setIsLangOpen(false);
  };

  return (
    <header className={cn('header-wrapper', isScrolled && 'scrolled')}>
      <div className="container">
        <div className="header">
          <a href="#" className="header__logo">
            <Logo color={isScrolled ? '#1F1F23' : '#ffffff'} />
          </a>
          
          <ul className="header__menu--desktop">
            <li><a href="#" className="header__menu-link anchor">{t('nav.overview')}</a></li>
            <li><a href="#schnell-section" className="header__menu-link anchor">{t('nav.onsite')}</a></li>
            <li><a href="#slider-2" className="header__menu-link anchor">{t('nav.backoffice')}</a></li>
            <li><a href="#features" className="header__menu-link anchor">{t('nav.features')}</a></li>
          </ul>

          <div className="header__actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="header__menu-burger">
              <div className={cn('parent-element header__popup-button language-switcher', isLangOpen && '_active')}>
                <button 
                  className="header__menu-burger-popup header__menu-popup" 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  aria-label="Change language"
                >
                  <div className="header__flag-icon" dangerouslySetInnerHTML={{ __html: flags[language] }} />
                  <svg className={cn('header__menu-burger-chevron', isLangOpen && 'rotated')} width="14" height="8" viewBox="0 0 14 8" fill="none">
                    <path d="M1 1L7 7L13 1" stroke={isScrolled ? "black" : "white"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </button>
                {isLangOpen && (
                  <div className="popup header-popup" style={{ display: 'block', opacity: 1 }}>
                    {(['de', 'en', 'tr'] as Language[]).map((lang) => (
                      <button 
                        key={lang}
                        className="lang-option" 
                        onClick={() => handleLangChange(lang)}
                        style={{ background: '#fff', display: 'flex', gap: '8px' }}
                      >
                        <div className="lang-flag" dangerouslySetInnerHTML={{ __html: flags[lang] }} />
                        <span className="header-popup__text">{lang.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a href="#contact" className="button anchor">
                {t('nav.booking')}
                <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
                  <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
                </svg>
              </a>
            </div>

            <div className="icon-menu-wrapper" onClick={toggleMenu}>
              <div className={cn('icon-menu', isMenuOpen && '_active')}><span></span></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <nav className={cn('menu__body', isMenuOpen && '_active')}>
        <ul className="header__menu">
           <li style={{ position: 'absolute', top: 0, right: 0 }}>
             <svg width="270" height="272" viewBox="0 0 270 272" fill="none">
                <path opacity="0.05" d="M249.304 169.875H205.777C194.362 169.875 185.081 160.614 185.081 149.172V105.629C185.081 94.2101 175.824 84.926 164.385 84.926H120.858C109.443 84.926 100.162 75.6652 100.162 64.2225V20.7035C100.162 9.28407 90.9049 0 79.4664 0H0V0.742725C8.7935 3.13337 15.29 11.1409 15.29 20.7035V64.2458C15.29 75.6652 24.5476 84.9492 35.9861 84.9492H79.5128C90.9281 84.9492 100.209 94.2101 100.209 105.653V149.195C100.209 160.614 109.466 169.898 120.905 169.898H164.432C175.847 169.898 185.128 179.159 185.128 190.602V234.144C185.128 245.564 194.385 254.848 205.824 254.848H249.35C259.582 254.848 268.051 262.275 269.722 272.046H270.046V190.625C270.046 179.206 260.789 169.922 249.35 169.922L249.304 169.875Z" fill="white"></path>
             </svg>
             <div className="icon-menu--close" onClick={closeMenu}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M33.6875 33.75C33.3125 34.125 32.625 34.125 32.25 33.75L24 25.4375L15.6875 33.75C15.3125 34.125 14.625 34.125 14.25 33.75C13.875 33.375 13.875 32.6875 14.25 32.3125L22.5625 24L14.25 15.75C13.875 15.375 13.875 14.6875 14.25 14.3125C14.625 13.9375 15.3125 13.9375 15.6875 14.3125L24 22.625L32.25 14.3125C32.625 13.9375 33.3125 13.9375 33.6875 14.3125C34.0625 14.6875 34.0625 15.375 33.6875 15.75L25.375 24L33.6875 32.3125C34.0625 32.6875 34.0625 33.375 33.6875 33.75Z" fill="white"></path>
                </svg>
             </div>
           </li>
           <li><a href="#" onClick={closeMenu} className="header__menu-link anchor">{t('nav.overview')}</a></li>
           <li><a href="#schnell-section" onClick={closeMenu} className="header__menu-link anchor">{t('nav.onsite')}</a></li>
           <li><a href="#slider-2" onClick={closeMenu} className="header__menu-link anchor">{t('nav.backoffice')}</a></li>
           <li><a href="#features" onClick={closeMenu} className="header__menu-link anchor">{t('nav.features')}</a></li>
           <li><a href="#contact-section" onClick={closeMenu} className="header__menu-link anchor">{t('nav.contact')}</a></li>
           <li>
             <a className="button button--blue anchor" href="#contact-section" onClick={closeMenu}>
               {t('nav.booking')}
               <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
                 <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
               </svg>
             </a>
           </li>
        </ul>
      </nav>
    </header>
  );
}
