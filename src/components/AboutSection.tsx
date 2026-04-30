'use client';

import React from 'react';

export default function AboutSection() {
  const stats = [
    { label: 'Founded', value: '2018' },
    { label: 'Global Offices', value: '3+' },
    { label: 'Industries Served', value: '7+' },
    { label: 'Experts', value: '50+' },
  ];

  return (
    <section className="about-section" id="about-section">
      <div className="container">
        <div className="about-section__grid">
          <div className="about-section__content">
            <h6 className="h6 text-blue-600 uppercase tracking-widest mb-4">About MindLabs</h6>
            <h2 className="h2 mb-6">
              Driving Digital Transformation <br />
              <span className="text-gray-500">with Precision & Trust</span>
            </h2>
            <p className="p1 mb-8 text-gray-700">
              MindLabs Technologies is a leading IT solutions provider dedicated to empowering modern organizations. 
              Since our inception in 2018, we have been at the forefront of digital innovation, helping businesses 
              architect secure, scalable, and high-performance ecosystems.
            </p>
            
            <div className="about-section__stats">
              {stats.map((stat, index) => (
                <div key={index} className="about-section__stat-item">
                  <div className="about-section__stat-value">{stat.value}</div>
                  <div className="about-section__stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <div className="about-section__action ">
              <a href="#slider-2" className="button button--blue button--large anchor">
                <span>Our Mission & Vision</span>
                <div className="button--svg">
                  <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
                    <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#FFF"></path>
                  </svg>
                </div>
              </a>
            </div>
          </div>
          
          <div className="about-section__image-wrapper">
            <div className="about-section__image-card">
              <img 
                src="/images/mission_vision_us_1777468862412.png" 
                alt="MindLabs Corporate" 
                className="about-section__img"
              />
            </div>
            
            <div className="about-section__decorative">
               <svg width="270" height="272" viewBox="0 0 270 272" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path opacity="0.1" d="M249.304 169.875H205.777C194.362 169.875 185.081 160.614 185.081 149.172V105.629C185.081 94.2101 175.824 84.926 164.385 84.926H120.858C109.443 84.926 100.162 75.6652 100.162 64.2225V20.7035C100.162 9.28407 90.9049 0 79.4664 0H0V0.742725C8.7935 3.13337 15.29 11.1409 15.29 20.7035V64.2458C15.29 75.6652 24.5476 84.9492 35.9861 84.9492H79.5128C90.9281 84.9492 100.209 94.2101 100.209 105.653V149.195C100.209 160.614 109.466 169.898 120.905 169.898H164.432C175.847 169.898 185.128 179.159 185.128 190.602V234.144C185.128 245.564 194.385 254.848 205.824 254.848H249.35C259.582 254.848 268.051 262.275 269.722 272.046H270.046V190.625C270.046 179.206 260.789 169.922 249.35 169.922L249.304 169.875Z" fill="#2567E8"></path>
               </svg>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .about-section {
          padding-block: 100px;
          background: #FFF;
          overflow: hidden;
        }
        .about-section__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .about-section__stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-top: 48px;
        }
        .about-section__stat-item {
          padding: 32px;
          background: #F8F9FA;
          border-radius: 24px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 180px;
          justify-content: center;
        }
        .about-section__stat-item:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(37, 103, 232, 0.08);
          background: #FFF;
          outline: 1px solid rgba(37, 103, 232, 0.1);
        }
        .about-section__stat-value {
          font-family: 'Sora', sans-serif;
          font-size: 52px;
          font-weight: 800;
          line-height: 1;
          color: #1F1F23;
        }
        .about-section__stat-label {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: #2567E8;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          line-height: 1.4;
        }
        .about-section__action {
          margin-top: 56px;
        }
        .button--large {
          height: 60px;
          padding: 0 44px;
          border-radius: 30px;
          font-size: 16px;
          font-weight: 700;
          width: fit-content;
          box-shadow: 0 8px 20px rgba(37, 103, 232, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }
        .button--large span {
          line-height: 1;
          display: block;
        }
        .button--large .button--svg {
          width: auto;
          height: auto;
          display: flex;
          align-items: center;
        }
        .about-section__image-wrapper {
          position: relative;
        }
        .about-section__image-card {
          position: relative;
          border-radius: 40px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          z-index: 2;
        }
        .about-section__decorative {
          position: absolute;
          top: -40px;
          right: -40px;
          z-index: 1;
        }
        .about-section__img {
          width: 100%;
          height: 600px;
          object-fit: cover;
        }
        @media (max-width: 1199px) {
          .about-section__grid {
            gap: 40px;
          }
          .about-section__stat-value {
            font-size: 40px;
          }
        }
        @media (max-width: 991px) {
          .about-section__grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .about-section__img {
            height: 400px;
          }
        }
        @media (max-width: 480px) {
          .about-section__stats {
            grid-template-columns: 1fr;
          }
          .about-section__stat-item {
            min-height: auto;
            padding: 24px;
          }
        }
      `}</style>
    </section>
  );
}
