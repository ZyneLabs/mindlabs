'use client';

import React from 'react';

export default function ImgsSection() {
  return (
    <div className="imgs-section hidden md:block" id="imgs-section">
     {/*  <div className="container" style={{ marginBottom: '40px' }}>
        <h3 className="h3">Trusted Partners</h3>
        <p className="p1">Working with globally trusted brands: Fortinet, Huawei, Cisco, Microsoft, Dell, HP, Lenovo, and many more across Cybersecurity, Infrastructure, and AI.</p>
      </div> */}
      <div className="imgs-section__wrapper">
        <div className="imgs-section__img-wrapper">
          <img width="520" height="520" loading="eager" className="imgs-section__img" src="/images/cybersecurity_hero_card_1777468690258.png" alt="Cybersecurity partners" />
        </div>
        <div className="imgs-section__img-wrapper">
          <img width="520" height="520" loading="eager" className="imgs-section__img" src="/images/cloud_infrastructure_card_1777468707406.png" alt="Infrastructure partners" />
        </div>
        <div className="imgs-section__img-wrapper">
          <img width="520" height="520" loading="eager" className="imgs-section__img" src="/images/ai_automation_card_1777468723019.png" alt="Cloud partners" />
          <svg width="168" height="168" viewBox="0 0 168 168" fill="none">
            <path d="M47.25 36.5312C50.5312 34.5625 54.6875 34.5625 57.9688 36.75L120.969 75.0312C124.031 77 126 80.5 126 84C126 87.7188 124.031 91.2188 120.969 92.9688L57.9688 131.469C54.6875 133.438 50.5312 133.656 47.25 131.688C43.9688 129.938 42 126.438 42 122.5V45.5C42 41.7812 43.9688 38.2812 47.25 36.5312ZM54.25 42.6562C53.1562 42 51.8438 42 50.75 42.6562C49.6562 43.0938 49 44.4062 49 45.5V122.5C49 123.812 49.6562 125.125 50.75 125.562C51.8438 126.219 53.1562 126.219 54.25 125.562L117.25 87.0625C118.344 86.4062 119 85.3125 119 84C119 82.9062 118.344 81.8125 117.25 81.1562L54.25 42.6562Z" fill="white"></path>
          </svg>
        </div>
        {[...Array(7)].map((_, i) => (
          <div key={i} className="imgs-section__item"></div>
        ))}
      </div>
    </div>
  );
}
