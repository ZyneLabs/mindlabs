'use client';

import React from 'react';
import { useTranslation } from '@/lib/LanguageContext';

export default function MapSection() {
  const { t } = useTranslation();

  const trackers = [
    {
      id: 'first',
      label: 'T-23-E',
      title: 'Bosch GBH',
      subtitle: 'tracked by EYE BEACON',
      img: '/images/eye-beacon-side-840xAuto1.webp',
      icon: '/images/Rectangle164.webp',
      alt: 'perforator'
    },
    {
      id: 'second',
      label: 'F-D-19',
      title: '12V Minibagger',
      subtitle: 'tracked by FMC880',
      img: '/images/eye-beacon-side-840xAuto2.webp',
      icon: '/images/Rectangle1641.webp',
      alt: 'crane'
    },
    {
      id: 'third',
      label: 'X-D-20',
      title: 'Truck',
      subtitle: 'tracked by FMC650',
      img: '/images/eye-beacon-side-840xAuto3.webp',
      icon: '/images/Rectangle1642.webp',
      alt: 'manipulator'
    },
    {
      id: 'fourth',
      label: 'A-3-90',
      title: 'Vehicle',
      subtitle: 'tracked by FMC003',
      img: '/images/eye-beacon-side-840xAuto4.webp',
      icon: '/images/Rectangle1644.webp',
      alt: 'big truck'
    }
  ];

  return (
    <section className="map-section">
      <div className="map-section__bg-wrapper">
        <img width="4320" height="1920" loading="lazy" className="map-section__bg" src="/images/full-map.webp" alt="full map" />
        
        {trackers.map((tracker) => (
          <div key={tracker.id} className={`map-section__button-wrapper map-section__button-wrapper--${tracker.id}`}>
            <button className="button button--lime">{tracker.label}</button>
            <div className="map-section-popup">
              <p className="map-section-popup__title">{tracker.title}</p>
              <p className="map-section-popup__subtitle">{tracker.subtitle}</p>
              <img width="320" height="214" loading="lazy" src={tracker.img} alt={tracker.title} />
            </div>
            <div className="map-section__img-wrapper">
              <img width="120" height="120" loading="lazy" className="map-section__img" src={tracker.icon} alt={tracker.alt} />
            </div>
          </div>
        ))}
      </div>

      <div className="map-section__content-wrapper">
        <h4 className="h4">
          {t('map-section.title')} <br />
          <span className="h4--lime">{t('map-section.subtitle')}</span>
        </h4>

        <img loading="lazy" className="map-section__item-img" src="/images/map-img-1.webp" width="924" height="230" alt="parts of parts" />

        <p className="p2">
          {t('map-section.description')} <br /><br />
          <span>{t('map-section.future')}</span>
        </p>
      </div>
    </section>
  );
}
