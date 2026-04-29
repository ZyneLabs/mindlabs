'use client';

import React from 'react';
import { useTranslation } from '@/lib/LanguageContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  const { t } = useTranslation();

  const testimonials = [
    {
      quote: t('testimonials.quote1'),
      author: 'David Konrad',
      role: 'Site Manager',
      company: 'UrbanPro Construction AG',
      img: '/images/Rectangle158.webp'
    },
    {
      quote: t('testimonials.quote2'),
      author: 'Lisa Maurice',
      role: 'Project Manager',
      company: 'Schuster Construction Ltd.',
      img: '/images/Rectangle1571.webp'
    }
  ];

  return (
    <section className="mit-section">
      <img width="2880" height="1588" loading="lazy" className="mit-section__bg" src="/images/testimonials.webp" alt="bg image" />
      <div className="container mit-section__container">
        <div className="mit-section__title-wrapper">
          <h3 className="h3">
            {t('testimonials.title')} <br />
            <span className="h3--lime">{t('testimonials.subtitle')}</span>
          </h3>
          <p className="p1">{t('testimonials.description')}</p>
        </div>

        <div className="mit-section__content">
           <svg className="mit-section__svg" xmlns="http://www.w3.org/2000/svg" width="583" height="583" viewBox="0 0 583 583" fill="none">
              <path d="M516.535 292.017C516.535 292.017 516.058 292.017 515.74 292.017H358.164C321.274 292.017 291.46 262.123 291.46 225.313V67.4986C291.46 67.4986 291.46 67.1011 291.46 66.942C291.46 66.8625 291.46 66.7035 291.46 66.7035C291.46 29.8139 261.567 0 224.757 0H66.7035C29.8139 0 0 29.8934 0 66.7035V224.757C0 261.646 29.8934 291.46 66.7035 291.46H66.8625C66.8625 291.46 67.4986 291.46 67.8166 291.46H225.393C262.282 291.46 292.096 321.354 292.096 358.164V515.978C292.096 516.773 292.017 517.489 292.017 518.284C293.05 554.14 322.387 583 358.482 583H516.296C553.186 583 583 553.107 583 516.297V358.72C583 321.91 553.266 292.096 516.535 291.937V292.017Z" fill="#38383C"></path>
           </svg>

           <div className="swiper mitSwiper">
              <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                spaceBetween={30}
                className="swiper-wrapper mit-section__content-wrapper mit-section__content-wrapper--swiper"
              >
                {testimonials.map((item, i) => (
                  <SwiperSlide key={i} className="swiper-slide">
                    <div>
                      <div className="mit-section__img-small-wrapper">
                        <img src={item.img} alt={item.author} className="mit-section__img-small" />
                      </div>
                      <div className="mit-section__img-text">
                        <p className="p2 p2--racon">{item.quote}</p>
                        <h6 className="mit-section__img-small-text">
                          <span>{item.author}</span> <br />
                          {item.role} <br />
                          {item.company}
                        </h6>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
           </div>

           <div className="mit-section__content-wrapper mit-section__content-wrapper--block">
              <div className="mit-section__content-flex mit-section__content-flex--reverse">
                <div className="mit-section__img-small-wrapper mit-section__img-small-wrapper--second">
                  <img width="380" height="380" loading="lazy" className="mit-section__img-small" src="/images/Rectangle1571.webp" alt="woman works" />
                </div>
                <div className="mit-section__img-text">
                  <p className="p2 p2--racon">{t('testimonials.quote1')}</p>
                  <h6 className="mit-section__img-small-text">
                    <span>Lisa Maurice</span> <br />
                    Project Manager <br />
                    Schuster Construction Ltd.
                  </h6>
                </div>
              </div>
              <div className="mit-section__content-flex">
                <div className="mit-section__img-small-wrapper">
                  <img width="380" height="380" loading="lazy" className="mit-section__img-small" src="/images/Rectangle158.webp" alt="man works" />
                </div>
                <div className="mit-section__img-text">
                  <p className="p2 p2--racon">{t('testimonials.quote2')}</p>
                  <h6 className="mit-section__img-small-text">
                    <span>David Konrad</span> <br />
                    Site Manager <br />
                    UrbanPro Construction AG
                  </h6>
                </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
