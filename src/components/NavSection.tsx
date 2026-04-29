'use client';

import React from 'react';
import { useTranslation } from '@/lib/LanguageContext';

export default function NavSection() {
  const { t } = useTranslation();

  const items = [
    {
      id: 'dashboard',
      title: t('dashboard.title'),
      subtitle: t('dashboard.subtitle'),
      description: t('dashboard.description'),
      features: [t('dashboard.feature1'), t('dashboard.feature2')],
      img: '/images/cards1.webp',
      imgMobile: '/images/cards11x.webp',
      reverse: true
    },
    {
      id: 'personalmanagement',
      title: t('personalmanagement.title'),
      subtitle: t('personalmanagement.subtitle'),
      description: t('personalmanagement.description'),
      features: [t('personalmanagement.feature1'), t('personalmanagement.feature2'), t('personalmanagement.feature3')],
      img: '/images/cards2.webp',
      imgMobile: '/images/cards21x.webp',
      reverse: false
    },
    {
      id: 'kontakt',
      title: t('kontakt.title'),
      subtitle: t('kontakt.subtitle'),
      description: t('kontakt.description'),
      features: [t('kontakt.feature1'), t('kontakt.feature2'), t('kontakt.feature3')],
      img: '/images/cards3.webp',
      imgMobile: '/images/cards31x.webp',
      reverse: true
    },
    {
      id: 'bauvorhaben',
      title: t('bauvorhaben.title'),
      subtitle: t('bauvorhaben.subtitle'),
      description: t('bauvorhaben.description'),
      features: [t('bauvorhaben.feature1'), t('bauvorhaben.feature2')],
      img: '/images/cards4.webp',
      imgMobile: '/images/cards41x.webp',
      reverse: false
    },
    {
      id: 'einkauf',
      title: t('einkauf.title'),
      subtitle: t('einkauf.subtitle'),
      description: t('einkauf.description'),
      features: [t('einkauf.feature1'), t('einkauf.feature2'), t('einkauf.feature3'), t('einkauf.feature4')],
      img: '/images/cards5.webp',
      imgMobile: '/images/cards51x.webp',
      reverse: true
    },
    {
      id: 'fuhrpark',
      title: t('fuhrpark.title'),
      subtitle: t('fuhrpark.subtitle'),
      description: t('fuhrpark.description'),
      features: [t('fuhrpark.feature1'), t('fuhrpark.feature2'), t('fuhrpark.feature3')],
      img: '/images/cards6.webp',
      imgMobile: '/images/cards61x.webp',
      reverse: false
    }
  ];

  return (
    <section className="nav-section">
      <div className="container nav-section__container">
        <div className="nav-section__title-wrapper">
          <h3 className="h3">{t('nav-section.title')}</h3>
          <p className="p1">{t('nav-section.description')}</p>
        </div>
        <div className="nav-section__content-wrapper">
          <div className="nav-section__content-left">
            <div className="nav-section__link-wrapper">
              {items.map((item) => (
                <a key={item.id} className="nav-section__link p1" href={`#${item.id}`}>
                  {t(`nav-section.link.${item.id}`)}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="nav-section__content">
              {items.map((item) => (
                <div key={item.id} className="nav-section__item-wrapper" id={item.id}>
                  <div className="nav-section__img-wrapper">
                    <picture>
                      <source media="(min-width: 768px)" srcSet={item.img} type="image/webp" />
                      <source media="(max-width: 767px)" srcSet={item.imgMobile} type="image/webp" />
                      <img loading="lazy" className="nav-section__img" src={item.img} width="791" height="568" alt={item.id} />
                    </picture>
                  </div>
                  <div className={`nav-section__item ${item.reverse ? 'nav-section__item--right' : ''}`}>
                    <div>
                      <h5 className="h5">
                        {item.title} <br />
                        <span className="h5--light">{item.subtitle}</span>
                      </h5>
                      <p className="p1">{item.description}</p>
                    </div>
                    <ul>
                      {item.features.map((feature, idx) => (
                        <li key={idx}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.75 7.21875C19.0625 7.53125 19.0625 8 18.75 8.28125L10.5 16.5312C10.2188 16.8438 9.75 16.8438 9.46875 16.5312L5.21875 12.2812C4.90625 12 4.90625 11.5312 5.21875 11.2188C5.5 10.9375 5.96875 10.9375 6.25 11.2188L10 14.9688L17.7188 7.21875C18 6.9375 18.4688 6.9375 18.75 7.21875Z" fill="#2567E8"></path>
                          </svg>
                          <p className="p2">{feature}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
