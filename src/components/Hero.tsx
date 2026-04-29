'use client';

import React from 'react';

export default function Hero() {
  return (
    <section className="hero-section" id="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="absolute top-[0%] left-1/2 -translate-x-1/2 w-full max-w-[900px] aspect-square pointer-events-none z-0 flex items-center justify-center opacity-80 animate-[pulse_10s_ease-in-out_infinite]">
        <svg viewBox="0 0 600 600" className="w-full h-full animate-[spin_180s_linear_infinite]" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Triquetra wireframe approximation matching the screenshot */}
          {/* Top Loop */}
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={`loop1-${i}`} transform={`rotate(${i * 1.5 - 30} 300 300)`}>
              <path d="M300 80 C380 250 420 320 300 350 C180 320 220 250 300 80 Z" stroke="#000" strokeWidth="0.15" className="opacity-20" />
            </g>
          ))}
          {/* Bottom Right Loop */}
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={`loop2-${i}`} transform={`rotate(${120 + i * 1.5 - 30} 300 300)`}>
              <path d="M300 80 C380 250 420 320 300 350 C180 320 220 250 300 80 Z" stroke="#000" strokeWidth="0.15" className="opacity-20" />
            </g>
          ))}
          {/* Bottom Left Loop */}
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={`loop3-${i}`} transform={`rotate(${240 + i * 1.5 - 30} 300 300)`}>
              <path d="M300 80 C380 250 420 320 300 350 C180 320 220 250 300 80 Z" stroke="#000" strokeWidth="0.15" className="opacity-20" />
            </g>
          ))}
          {/* Inner defining lines to give depth */}
          <path d="M300 60 C400 250 450 350 300 380 C150 350 200 250 300 60 Z" stroke="#000" strokeWidth="1" className="opacity-10" />
          <path d="M300 60 C400 250 450 350 300 380 C150 350 200 250 300 60 Z" transform="rotate(120 300 300)" stroke="#000" strokeWidth="1" className="opacity-10" />
          <path d="M300 60 C400 250 450 350 300 380 C150 350 200 250 300 60 Z" transform="rotate(240 300 300)" stroke="#000" strokeWidth="1" className="opacity-10" />
        </svg>
      </div>

      <div className="container">
        <div className="hero-section__content">
          <h1 className="display !text-black">
            MindLabs Technologies <br />
            <span className="text-blue-600">Where Technology Meets Trust</span>
          </h1>
          <p className="p2 !text-gray-800 font-medium">
            Empowering organizations with secure, scalable, and modern IT solutions. We architect performance-driven systems that align technology with business strategy.
          </p>
          <div className="hero-section--flex">
            <a className="button button--blue anchor" href="#contact-section">
              Get in Touch
              <div className="button--svg">
                <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
                  <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
                </svg>
              </div>
            </a>
            <a href="#nav-section" className="button button--lime anchor">
              Explore Solutions
              <div className="button--svg">
                <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M5.5 6.5C5.5 5.6875 6.15625 5 7 5H10C10.8125 5 11.5 5.6875 11.5 6.5V9.5C11.5 10.3438 10.8125 11 10 11H7C6.15625 11 5.5 10.3438 5.5 9.5V6.5ZM7 9.5H10V6.5H7V9.5ZM5.5 14.5C5.5 13.6875 6.15625 13 7 13H10C10.8125 13 11.5 13.6875 11.5 14.5V17.5C11.5 18.3438 10.8125 19 10 19H7C6.15625 19 5.5 18.3438 5.5 17.5V14.5ZM7 17.5H10V14.5H7V17.5ZM18 5C18.8125 5 19.5 5.6875 19.5 6.5V9.5C19.5 10.3438 18.8125 11 18 11H15C14.1562 11 13.5 10.3438 13.5 9.5V6.5C13.5 5.6875 14.1562 5 15 5H18ZM18 6.5H15V9.5H18V6.5ZM13.5 14.5C13.5 13.6875 14.1562 13 15 13H18C18.8125 13 19.5 13.6875 19.5 14.5V17.5C19.5 18.3438 18.8125 19 18 19H15C14.1562 19 13.5 18.3438 13.5 17.5V14.5ZM15 17.5H18V14.5H15V17.5Z" fill="#1F1F23"></path>
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
