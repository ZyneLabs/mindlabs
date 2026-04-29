'use client';

import React from 'react';
import { useTranslation } from '@/lib/LanguageContext';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero-section" id="hero-section">
      <div className="hero-section__img-wrapper">
        <picture>
          <source media="(min-width: 1023px)" srcSet="/images/hero.webp" type="image/webp" />
          <source media="(min-width: 451px)" srcSet="/images/hero-x1.webp" type="image/webp" />
          <source media="(max-width: 450px)" srcSet="/images/hero-x05.webp" type="image/webp" />
          <img 
            width="2880" height="1440" 
            decoding="async" 
            fetchPriority="high" 
            className="hero-section__img" 
            loading="eager" 
            src="/images/hero.webp" 
            alt="hero image" 
          />
        </picture>
      </div>
      <div className="container">
        <div className="hero-section__content">
          <h1 className="display">
            {t('hero.title')} <br />
            <span dangerouslySetInnerHTML={{ __html: t('hero.subtitle') }} />
          </h1>
          <p className="p2">
            {t('hero.description')}
          </p>
          <div className="hero-section--flex">
            <a className="button button--blue anchor" href="#contact-section">
              {t('nav.booking')}
              <div className="button--svg">
                <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
                  <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
                </svg>
              </div>
            </a>
            <a href="#features" className="button button--lime anchor">
              {t('hero.feature')}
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
