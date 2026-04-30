'use client';

import React from 'react';

const Logo = () => (
  <img src="/logo.png" alt="MindLabs Logo" width="180" height="auto" style={{ display: 'block', maxWidth: '100%', height: 'auto' }} />
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__top" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px' }}>
          <div className="footer__brand" style={{ maxWidth: '400px' }}>
            <a href="#" className="footer__logo">
              <Logo />
            </a>
            <p className="p3" style={{ marginTop: '20px', opacity: 0.8 }}>Design and deliver secure, scalable, and high-performance IT ecosystems for organizations to operate smarter and safer.</p>
          </div>
          <div className="footer__nav" style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
            <div className="footer__nav-group">
              <h4 className="h5" style={{ marginBottom: '16px', color: "#FFF" }}>Explore</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li><a href="#" className="p3">Solutions</a></li>
                <li><a href="#features" className="p3">Industries</a></li>
                <li><a href="#contact-section" className="p3">Contact</a></li>
              </ul>
            </div>
            <div className="footer__nav-group">
              <h4 className="h5" style={{ marginBottom: '16px', color: "#FFF" }}>Company</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li><a href="#about-section" className="p3">About Us</a></li>
                <li><a href="#" className="p3">Partners</a></li>
                <li><a href="#contact-section" className="p3">Contact</a></li>
              </ul>
            </div>
            <div className="footer__nav-group">
              <h4 className="h5" style={{ marginBottom: '16px' , color: "#FFF"}}>Legal</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li><a href="#" className="p3">Privacy Policy</a></li>
                <li><a href="#" className="p3">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom" style={{ marginTop: '60px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <p className="p3">© {new Date().getFullYear()} MindLabs Technologies. All rights reserved.</p>
          <p className="p3" style={{ opacity: 0.6, fontStyle: 'italic' }}>Powering Secure & Scalable Enterprises</p>
          <div className="footer__social">
            {/* Social links if any */}
          </div>
        </div>
      </div>
    </footer>
  );
}
