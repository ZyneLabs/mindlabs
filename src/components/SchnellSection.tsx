'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const HEADER_HEIGHT = 0;

interface SlideData {
  title: string;
  text: string;
  button: string;
  img: string;
  imgMobile: string;
  icon: React.ReactNode;
}

function SlideContent({ slide }: { slide: SlideData }) {
  return (
    <>
      <div className="schnell-section__img-wrapper">
        <picture>
          <source media="(min-width: 600px)" srcSet={slide.img} type="image/webp" />
          <source media="(max-width: 601px)" srcSet={slide.imgMobile} type="image/webp" />
          <img loading="lazy" className="schnell-section__img" src={slide.img} width="1440" height="1560" alt="map with dots" />
        </picture>
      </div>
      <div className="schnell-section__text-wrapper">
        <div className="schnell-section__icon">
          {slide.icon}
        </div>
        <h5 className="h5">{slide.title}</h5>
        <p className="p3">{slide.text}</p>
        <a href="#features" className="button button--lime anchor">
          {slide.button}
          <div className="button--svg">
            <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
            </svg>
          </div>
        </a>
      </div>
    </>
  );
}

export default function SchnellSection() {
  const [isMobile, setIsMobile] = useState(false);
  const slider1Ref = useRef<HTMLDivElement>(null);
  const slider2Ref = useRef<HTMLDivElement>(null);

  const slides1: SlideData[] = [
    {
      title: 'RTK-Aufmaße - 1 cm genau und direkt abrechenbar',
      text: 'Mit präzisen RTK-Aufmaßen erfassen Sie Ihre Leistungen zentimetergenau und in Echtzeit. Alle Daten sind sofort dokumentiert und direkt abrechenbar.',
      button: 'Alle Features',
      img: '/images/img1.webp',
      imgMobile: '/images/img1-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M44 33C46.1875 33 48 34.8125 48 37V44C48 46.25 46.1875 48 44 48H20C17.875 48 16.1875 46.4375 16 44.4375C16 44.3125 16 44.1875 16 44V20C16 17.8125 17.75 16 20 16H27C29.1875 16 31 17.8125 31 20V33H44ZM28 34V30H24C23.4375 30 23 29.5625 23 29C23 28.5 23.4375 28 24 28H28V24H24C23.4375 24 23 23.5625 23 23C23 22.5 23.4375 22 24 22H28V20C28 19.5 27.5 19 27 19H20C19.4375 19 19 19.5 19 20V44C19 44.0625 19 44.125 19 44.125C19 44.625 19.4375 45 20 45H44C44.5 45 45 44.5625 45 44V37C45 36.5 44.5 36 44 36H42V40C42 40.5625 41.5 41 41 41C40.4375 41 40 40.5625 40 40V36H36V40C36 40.5625 35.5 41 35 41C34.4375 41 34 40.5625 34 40V36H30V40C30 40.5625 29.5 41 29 41C28.4375 41 28 40.5625 28 40V36H24C23.4375 36 23 35.5625 23 35C23 34.5 23.4375 34 24 34H28Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Mobile Zeiterfassung',
      text: 'Vergiss Papier-Stundenzettel und das Chaos am Wochenende. Mit Racons mobiler Zeiterfassung können Arbeitszeiten direkt auf der Baustelle erfasst werden - auch ohne Internetverbindung.',
      button: 'Alle Features',
      img: '/images/img2.webp',
      imgMobile: '/images/img2-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M48 32C48 40.875 40.8125 48 32 48C23.125 48 16 40.875 16 32C16 28.6875 17 25.625 18.75 23.0625C19.1875 22.375 20.125 22.1875 20.8125 22.625C21.5 23.125 21.6875 24.0625 21.1875 24.75C19.8125 26.8125 18.9375 29.3125 18.9375 32C18.9375 39.1875 24.8125 45 31.9375 45C39.125 45 45 39.1875 45 32C45 25.375 39.9375 19.875 33.5 19.125V22.5C33.5 23.375 32.8125 24 31.9375 24C31.125 24 30.4375 23.375 30.4375 22.5V17.5C30.4375 16.6875 31.125 16 31.9375 16C40.8125 16 48 23.1875 48 32ZM33 30.9375C33.625 31.5625 33.625 32.5 33 33.0625C32.4375 33.6875 31.5 33.6875 30.9375 33.0625L25.9375 28.0625C25.3125 27.5 25.3125 26.5625 25.9375 25.9375C26.5 25.375 27.4375 25.375 28 25.9375L33 30.9375Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Foto- & Aufgabendokumentation',
      text: 'Mit dem Smartphone lassen sich Baufortschritte, Sicherheitsmängel oder Aufgaben direkt in der App erfassen und dokumentieren. Fotos können mit Kommentaren versehen und gezielt Projekten zugeordnet werden.',
      button: 'Alle Features',
      img: '/images/img3.webp',
      imgMobile: '/images/img3-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M21.0625 25.5625C20.8125 25.8125 20.4375 26 20 26C19.625 26.0625 19.1875 25.875 18.9375 25.5625L16.4375 23.0625C15.8125 22.5 15.8125 21.5625 16.4375 21C17 20.375 17.9375 20.375 18.5 21L19.9375 22.375L23.375 18.5C23.9375 17.9375 24.875 17.875 25.5 18.4375C26.0625 19 26.125 19.9375 25.5625 20.5625L21.0625 25.5625ZM21.0625 35.5625C20.8125 35.8125 20.4375 36 20 36C19.625 36.0625 19.1875 35.875 18.9375 35.5625L16.4375 33.0625C15.8125 32.5 15.8125 31.5625 16.4375 30.9375C17 30.375 17.9375 30.375 18.5 30.9375L19.9375 32.375L23.375 28.5C23.9375 27.9375 24.875 27.875 25.5 28.4375C26.0625 28.9375 26.125 29.9375 25.5625 30.5625L21.0625 35.5625ZM29.5 23.5C28.625 23.5 28 22.875 28 22C28 21.1875 28.625 20.5 29.5 20.5H46.5C47.3125 20.5 48 21.1875 48 22C48 22.875 47.3125 33.5 46.5 33.5H29.5C28.625 33.5 28 32.875 28 32ZM26 42C26 41.1875 26.625 40.5 27.5 40.5H46.5C47.3125 40.5 48 41.1875 48 42C48 42.875 47.3125 43.5 46.5 43.5H27.5C26.625 43.5 26 42.875 26 42ZM20 44C18.875 44 18 43.125 18 42C18 40.9375 18.875 40 20 40C21.0625 40 22 40.9375 22 42C22 43.125 21.0625 44 20 44Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Digitale Unterschriften direkt vor Ort',
      text: 'Mit Racon können Mitarbeiter, Subunternehmer oder Bauleiter ihre Tagesberichte, Lieferungen oder Sicherheitseinweisungen direkt auf dem Gerät digital unterschreiben - rechtssicher und sicher.',
      button: 'Alle Features',
      img: '/images/img4.webp',
      imgMobile: '/images/img4-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M17 44C17 44.5625 17.4375 45 18 45H37.8125C37.375 46.75 35.8125 48 34 48H17.9375C15.75 48 14 46.25 14 44V20C14 17.8125 15.75 16 17.9375 16H29.3125C30.375 16 31.375 16.4375 32.125 17.1875L36.8125 21.875C37.5625 22.625 38 23.625 38 24.6875V28.9375L34.9375 31.9375V26H30C28.875 26 28 25.125 28 24V19.0625H18C17.4375 19.0625 17 19.5 17 20.0625V44ZM32.25 37.4375L42.125 27.625L46.375 31.875L36.5625 41.75C36.375 41.9375 36.125 42 35.875 42H31C30 42 29.0625 41.4375 28.625 40.5625C28.4375 40.1875 28.125 40.125 28 40.125C27.8125 40.125 27.5 40.1875 27.3125 40.5L26.875 41.5C26.6875 41.8125 26.3125 42 26 42H25.875C25.5 42 25.125 41.75 25 41.3125L24 38.1875L23.3125 40.1875C22.9375 41.3125 21.9375 42 20.75 42H20C19.4375 42 19 41.5625 19 41C19 40.5 19.4375 40 20 40H20.75C21.0625 40 21.3125 39.8125 21.4375 39.5625L22.5625 36.125C22.75 35.5 23.3125 35.125 24 35.125C24.625 35.125 25.1875 35.5 25.375 36.125L26.25 38.75C27.5 37.75 29.625 38.125 30.375 39.625C30.5 39.875 30.75 40 31 40H32V38.125C32 37.875 32.0625 37.625 32.25 37.4375ZM49.5 26.5C50.125 27.125 50.125 28.125 49.5 28.75L47.8125 30.4375L43.5625 26.1875L45.25 24.5C45.875 23.875 46.875 23.875 47.5 24.5L49.5 26.5Z" fill="#2567E8"></path>
        </svg>
      )
    }
  ];

  const slides2: SlideData[] = [
    {
      title: 'Project Dashboard & KPIs',
      text: 'Das Racon-Dashboard bietet eine klare Übersicht über laufende Projekte, Fristen, offene Aufgaben und zentrale Kennzahlen. Ansichten lassen sich filtern, sortieren und individuell anpassen.',
      button: 'Alle Features',
      img: '/images/img1-1.webp',
      imgMobile: '/images/img1-1-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M27.5 31.5V38.5C27.5 39.375 26.8125 40 26 40C25.125 40 24.5 39.375 24.5 38.5V31.5C24.5 30.6875 25.125 30 26 30C26.8125 30 27.5 30.6875 27.5 31.5ZM30.5 25.5C30.5 24.6875 31.125 24 32 24C32.8125 24 33.5 24.6875 33.5 25.5V38.5C33.5 39.375 32.8125 40 32 40C31.125 40 30.5 39.375 30.5 38.5V25.5ZM39.5 35.5V38.5C39.5 39.375 38.8125 40 38 40C37.125 40 36.5 39.375 36.5 38.5V35.5C36.5 34.6875 37.125 34 38 34C38.8125 34 39.5 34.6875 39.5 35.5ZM18 22C18 19.8125 19.75 18 22 18H42C44.1875 18 46 19.8125 46 22V42C46 44.25 44.1875 46 42 46H22C19.75 46 18 44.25 18 42V22ZM21 22V42C21 42.5625 21.4375 43 22 43H42C42.5 43 43 42.5625 43 42V22C43 21.5 42.5 21 42 21H22C21.4375 21 21 21.5 21 22Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Subunternehmerverwaltung und direkte Abrechnung',
      text: 'Verwalten Sie Ihre Subunternehmer effizient - hinterlegen Sie Stammdaten, Verträge, Qualifikationsnachweise und Sicherheitsdokumente zentral im System.',
      button: 'Alle Features',
      img: '/images/img2-1.webp',
      imgMobile: '/images/img2-1-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M33 34C35.75 34 38 36.25 38 39C38 39.5625 37.5 40 37 40H25C24.4375 40 24 39.5625 24 39C24 36.25 26.1875 34 29 34H33ZM31 32C28.75 32 27 30.25 27 28C27 25.8125 28.75 24 31 24C33.1875 24 35 25.8125 35 28C35 30.25 33.1875 32 31 32ZM47 36C47.5 36 48 36.5 48 37V41C48 41.5625 47.5 42 47 42H46V36H47ZM47 20C47.5 20 48 20.5 48 21V25C48 25.5625 47.5 26 47 26H46V20H47ZM47 28C47.5 28 48 28.5 48 29V33C48 33.5625 47.5 34 47 34H46V28H47ZM40 16C42.1875 16 44 17.8125 44 20V44C44 46.25 42.1875 48 40 48H22C19.75 48 18 46.25 18 44V20C18 17.8125 19.75 16 22 16H40ZM41 44V20C41 19.5 40.5 19 40 19H22C21.4375 19 21 19.5 21 20V44C21 44.5625 21.4375 45 22 45H40C40.5 45 41 44.5625 41 44Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Fuhrparkverwaltung',
      text: 'Mit Racon behalten Sie Fahrzeuge, Maschinen und Geräte in Echtzeit im Blick. Standort, Wartung und Einsatz - alles übersichtlich, automatisch dokumentiert und jederzeit verfügbar.',
      button: 'Alle Features',
      img: '/images/img3-1.webp',
      imgMobile: '/images/img3-1-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M28 42C28 45.3125 25.3125 48 22 48C18.625 48 16 45.3125 16 42C13.75 42 12 40.25 12 38V20C12 17.8125 13.75 16 16 16H34C36.1875 16 38 17.8125 38 20V22H40.625C41.5625 22 42.4375 22.375 43.125 23.0625L48.9375 28.875C49.625 29.5625 50 30.4375 50 31.375V39H50.5C51.3125 39 52 39.6875 52 40.5C52 41.375 51.3125 42 50.5 42H48C48 45.3125 45.3125 48 42 48C38.625 48 36 45.3125 36 42H28ZM34 19H16C15.4375 19 15 19.5 15 20V38C15 38.5625 15.4375 39 16 39H16.75C17.8125 37.25 19.75 36 22 36C24.1875 36 26.125 37.25 27.1875 39H34C34.5 39 35 38.5625 35 38V20C35 19.5 34.5 19 34 19ZM41 25.1875C40.875 25.0625 40.75 25 40.625 25H38V31H46.875C46.8125 31 46.8125 31 46.8125 31L41 25.1875ZM22 39C20.3125 39 19 40.375 19 42C19 43.6875 20.3125 45 22 45C23.625 45 25 43.6875 25 42C25 40.375 23.625 39 22 39ZM42 45C43.625 45 45 43.6875 45 42C45 40.375 43.625 39 42 39C40.3125 39 39 40.375 39 42C39 43.6875 40.3125 45 42 45Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Mobile Inventarverwaltung mit QR-Code',
      text: 'Mit Racon lassen sich Geräte, Materialien und Werkzeuge ganz einfach per Smartphone und QR-Code erfassen, verfolgen und verwalten. So behalten Sie jederzeit den Überblick - mobil und effizient.',
      button: 'Alle Features',
      img: '/images/img4-1.webp',
      imgMobile: '/images/img4-1-no-dots05x.webp',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M24 17.5C24 16.6875 24.625 16 25.5 16C26.3125 16 27 16.6875 27 17.5V20H24V17.5ZM35 17.5C35 16.6875 35.625 16 36.5 16C37.3125 16 38 16.6875 38 17.5V20H35V17.5ZM32 17V20H30V17C30 16.5 30.4375 16 31 16C31.5 16 32 16.5 32 17ZM40 17C40 16.5 40.4375 16 41 16C41.5 16 42 16.5 42 17V33C42 33.5625 41.5 34 41 34C40.4375 34 40 33.5625 40 33V17ZM48 17.5V32.5C48 33.375 47.3125 34 46.5 34C45.625 34 45 33.375 45 32.5V17.5C45 16.6875 45.625 16 46.5 16C47.3125 16 48 16.6875 48 17.5ZM31.5 27C32.3125 27 33 27.6875 33 28.5V41.5C33 42.375 32.3125 43 31.5 43H22.5C21.625 43 21 42.375 21 41.5V28.5C21 27.6875 21.625 27 22.5 27H31.5ZM34 22C36.1875 22 38 23.8125 38 26V44C38 46.25 36.1875 48 34 48H20C17.75 48 16 46.25 16 44V26C16 23.8125 17.75 22 20 22H34ZM20 25C19.4375 25 19 25.5 19 26V44C19 44.5625 19.4375 45 20 45H34C34.5 45 35 44.5625 35 44V26C35 25.5 34.5 25 34 25H20Z" fill="#2567E8"></path>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width:767px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    function makeScrollSlider(sectionEl: HTMLElement) {
      const wrap = sectionEl.querySelector('.schnell-section__content-wrapper') as HTMLElement;
      if (!wrap) return;
      const slides = Array.from(wrap.children) as HTMLElement[];
      if (!slides.length) return;

      const bullets = Array.from(sectionEl.querySelectorAll('.swiper-pagination-bullet')) as HTMLElement[];

      let slideHeight = window.innerHeight - HEADER_HEIGHT;
      slides.forEach((sl) => { (sl as HTMLElement).style.height = `${slideHeight}px`; });

      const st = ScrollTrigger.create({
        trigger: sectionEl,
        start: `top+=${HEADER_HEIGHT} top`,
        end: () => `+=${slideHeight * (slides.length - 1)}`,
        pin: true,
        pinSpacing: false,
        scrub: true,
        snap: {
          snapTo: 1 / (slides.length - 1),
          duration: 0.1,
          ease: 'none',
          delay: 0
        },
        onUpdate: (self) => {
          gsap.to(wrap, {
            y: -(slideHeight * (slides.length - 1)) * self.progress,
            ease: 'none',
            overwrite: true,
          });
          const idx = Math.round(self.progress * (slides.length - 1));
          bullets.forEach((b, i) => b.classList.toggle('swiper-pagination-bullet-active', i === idx));
        },
      });

      const handleResize = () => {
        slideHeight = window.innerHeight - HEADER_HEIGHT;
        slides.forEach((sl) => { (sl as HTMLElement).style.height = `${slideHeight}px`; });
        st.refresh();
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        st.kill();
      };
    }

    const cleanups: (() => void)[] = [];
    if (slider1Ref.current) {
      const c = makeScrollSlider(slider1Ref.current);
      if (c) cleanups.push(c);
    }
    if (slider2Ref.current) {
      const c = makeScrollSlider(slider2Ref.current);
      if (c) cleanups.push(c);
    }

    return () => cleanups.forEach(c => c());
  }, [isMobile]);

  const renderSlides = (slides: SlideData[], pagClass: string, swiperClass: string) => {
    if (isMobile) {
      return (
        <Swiper
          modules={[Pagination]}
          pagination={{ el: `.${pagClass}`, clickable: true }}
          autoHeight={true}
          className={`${swiperClass} swiper-container`}
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i} className="schnell-section__slide">
              <SlideContent slide={slide} />
            </SwiperSlide>
          ))}
          <div className={`${pagClass}`}></div>
        </Swiper>
      );
    }

    return (
      <div className={`swiper ${swiperClass} swiper-container`}>
        <div className="swiper-wrapper schnell-section__content-wrapper">
          {slides.map((slide, i) => (
            <div key={i} className="swiper-slide schnell-section__slide">
              <SlideContent slide={slide} />
            </div>
          ))}
        </div>
        <div className={pagClass}>
          {slides.map((_, i) => (
            <span key={i} className={`swiper-pagination-bullet ${i === 0 ? 'swiper-pagination-bullet-active' : ''}`}></span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Slider 1: Baustellenteam */}
      <section id="slider-1" className="schnell" ref={slider1Ref}>
        <div className="schnell-section">
          <div className="container schnell-section__container">
            <div className="schnell-section__wrapper">
              <div className="schnell-section__title-wrapper">
                <h3 className="h3">
                  Features fürs Baustellenteam <br />
                  <span className="h3--light">Schnell, einfach & mobil</span>
                </h3>
                <p className="p2">Alle wichtigen Funktionen in der Smartphone-App - für schnellen und intuitiven Einsatz direkt vor Ort.</p>
              </div>
            </div>
            {renderSlides(slides1, 'swiper-pagination__first', 'mySwiper')}
          </div>
        </div>
      </section>

      {/* Slider 2: Backoffice */}
      <section id="slider-2" className="schnell" ref={slider2Ref}>
        <div className="schnell-section schnell-section--reverse">
          <div className="container schnell-section__container">
            <div className="schnell-section__wrapper">
              <div></div>
              <div className="schnell-section__title-wrapper">
                <h3 className="h3">
                  Features fürs Backoffice <br />
                  <span className="h3--light">Optimiert für den Arbeitsplatz</span>
                </h3>
                <p className="p2">Projekte, Teams und Ressourcen verwalten - klar strukturiert und stets aktuell.</p>
              </div>
            </div>
            {renderSlides(slides2, 'swiper-pagination', 'mySwiper-1')}
          </div>
        </div>
      </section>
    </>
  );
}
