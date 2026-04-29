'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Mit BOLD haben wir endlich die Transparenz, die uns gefehlt hat. Die Vernetzung von Baustelle und Büro spart uns täglich Zeit und Nerven.",
      author: "Michael Schmidt",
      role: "Bauleiter",
      company: "Schmidt Hochbau GmbH",
      image: "/images/Rectangle30.webp"
    }
  ];

  return (
    <section className="testimonials">
      <div className="container testimonials__container">
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: '.testimonials__button-prev',
            nextEl: '.testimonials__button-next',
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="testimonials__slide">
                <div className="testimonials__content">
                  <div className="testimonials__icon">
                    <svg width="64" height="48" viewBox="0 0 64 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.6667 0C8.35533 0 0 8.35533 0 18.6667V48H26.6667V21.3333H10.6667C10.6667 16.9152 14.2485 13.3333 18.6667 13.3333V0ZM56 0C45.6887 0 37.3333 8.35533 37.3333 18.6667V48H64V21.3333H48C48 16.9152 51.5818 13.3333 56 13.3333V0Z" fill="#D7E866"/>
                    </svg>
                  </div>
                  <h4 className="h4 testimonials__quote">"{item.quote}"</h4>
                  <div className="testimonials__author">
                    <p className="p1 testimonials__name">{item.author}</p>
                    <p className="p3 testimonials__role">{item.role}, {item.company}</p>
                  </div>
                </div>
                <div className="testimonials__image-wrapper">
                  <img src={item.image} alt={item.author} className="testimonials__image" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonials__nav">
          <button className="testimonials__button testimonials__button-prev">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="testimonials__button testimonials__button-next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
