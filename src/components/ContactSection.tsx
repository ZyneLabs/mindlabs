'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/LanguageContext';
import { clsx } from 'clsx';

export default function ContactSection() {
  const { t, language } = useTranslation();
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'loading' | null, message: string }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    setStatus({ 
      type: 'loading', 
      message: language === 'de' ? 'Wird gesendet...' : (language === 'tr' ? 'Gönderiliyor...' : 'Sending...') 
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: language === 'de' ? 'Vielen Dank! Ihre Nachricht wurde gesendet.' : (language === 'tr' ? 'Teşekkürler! Mesajınız gönderildi.' : 'Thank you! Your message has been sent.')
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          message: data.errors 
            ? Object.values(data.errors).join(', ') 
            : (language === 'de' ? 'Hoppla! Es gab ein Problem.' : 'Oops! There was a problem.')
        });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: language === 'de' ? 'Hoppla! Es gab ein Problem beim Senden.' : 'Oops! There was a problem submitting your form.'
      });
    }
  };

  return (
    <section className="contact-section" id="contact-section">
      <div className="container">
        <div className="contact-section__content-wrapper">
          <div className="contact-section__content">
            <div className="contact-section__svg-wrapper" style={{ position: 'absolute', top: 0, right: 0 }}>
              <svg width="270" height="272" viewBox="0 0 270 272" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_67_355)">
                  <path opacity="0.05" d="M249.304 169.875H205.777C194.362 169.875 185.081 160.614 185.081 149.172V105.629C185.081 94.2101 175.824 84.926 164.385 84.926H120.858C109.443 84.926 100.162 75.6652 100.162 64.2225V20.7035C100.162 9.28407 90.9049 0 79.4664 0H0V0.742725C8.7935 3.13337 15.29 11.1409 15.29 20.7035V64.2458C15.29 75.6652 24.5476 84.9492 35.9861 84.9492H79.5128C90.9281 84.9492 100.209 94.2101 100.209 105.653V149.195C100.209 160.614 109.466 169.898 120.905 169.898H164.432C175.847 169.898 185.128 179.159 185.128 190.602V234.144C185.128 245.564 194.385 254.848 205.824 254.848H249.35C259.582 254.848 268.051 262.275 269.722 272.046H270.046V190.625C270.046 179.206 260.789 169.922 249.35 169.922L249.304 169.875Z" fill="white"></path>
                  <path opacity="0.2" d="M216.056 0H164.408C175.824 0 185.104 9.26086 185.104 20.7035V64.2458C185.104 75.6652 194.362 84.9492 205.8 84.9492H249.327C260.742 84.9492 270.023 94.2101 270.023 105.653V0H216.079H216.056Z" fill="white"></path>
                  <path opacity="0.15" d="M249.304 84.926H205.777C194.362 84.926 185.081 75.6652 185.081 64.2225V20.7035C185.081 9.28407 175.824 0 164.385 0H79.4895C90.9048 0 100.186 9.26086 100.186 20.7035V64.2458C100.186 75.6652 109.443 84.9492 120.882 84.9492H164.408C175.824 84.9492 185.104 94.2101 185.104 105.653V149.195C185.104 160.614 194.362 169.898 205.8 169.898H249.327C260.742 169.898 270.023 179.159 270.023 190.602V105.676C270.023 94.2565 260.766 84.9724 249.327 84.9724L249.304 84.926Z" fill="white"></path>
                </g>
              </svg>
            </div>
            <div>
              <h3 className="h3">
                {t('contact-section.title')} <br />
                <span className="h3--lime">{t('contact-section.subtitle')}</span>
              </h3>
              <p className="p1">
                {t('contact-section.description')} <br /><br />
                <span>{t('contact-section.cta')}</span>
              </p>
            </div>
            <div>
              <div className="contact-section__img-wrapper">
                <img loading="lazy" className="contact-section__content-img" width="176" height="176" src="/images/Rectangle157.webp" alt="Recep Ogras" />
                <div className="contact-section__content-text">
                  <h5>Recep Ogras</h5>
                  <p>Executive Manager</p>
                  <p>Building Infrastructure Construction Technologies GmbH (Bicon Tech)</p>
                </div>
              </div>
              <div className="contact-section__contacts-wrapper">
                <div className="contact-section__contacts-text">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 11.0312C15.7188 11.3438 16.125 12.125 15.9062 12.9062L15.25 15.75C15.125 16.5 14.4688 17 13.6875 17C6.125 17 0 10.875 0 3.3125C0 2.53125 0.5 1.875 1.25 1.71875L4.09375 1.0625C4.875 0.875 5.65625 1.28125 5.96875 2L7.3125 5.125C7.59375 5.78125 7.375 6.5625 6.84375 7.03125L5.78125 7.875C6.59375 9.25 7.75 10.4062 9.15625 11.2188L10 10.1875C10.4688 9.625 11.25 9.40625 11.9375 9.71875L15 11.0312ZM14.4688 12.5625C14.5 12.5 14.4688 12.4375 14.4062 12.375L11.3438 11.0625C11.2812 11.0312 11.2188 11.0625 11.1875 11.0938L9.9375 12.625C9.71875 12.9062 9.3125 12.9688 9 12.8125C6.90625 11.7812 5.1875 10.0625 4.15625 7.96875C4 7.65625 4.09375 7.28125 4.34375 7.0625L5.875 5.8125C5.9375 5.78125 5.9375 5.71875 5.90625 5.65625L4.59375 2.59375C4.5625 2.5625 4.53125 2.5 4.46875 2.5L4.4375 2.53125L1.59375 3.1875C1.53125 3.1875 1.46875 3.25 1.46875 3.3125C1.46875 10.0312 6.96875 15.5 13.6875 15.5C13.75 15.5 13.8125 15.4375 13.8125 15.4062L14.4688 12.5625Z" fill="#D7E866"></path>
                  </svg>
                  <a href="tel:+4961512734670">+49 (0) 6151 2734670</a>
                </div>
                <div className="contact-section__contacts-text">
                  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 0C15.0938 0 16 0.90625 16 2V10C16 11.125 15.0938 12 14 12H2C0.875 12 0 11.125 0 10V2C0 0.90625 0.875 0 2 0H14ZM2 1.5C1.71875 1.5 1.5 1.75 1.5 2V2.71875L6.6875 7.03125C7.40625 7.625 8.5625 7.625 9.28125 7.03125L14.5 2.71875V2C14.5 1.75 14.25 1.5 14 1.5H2ZM14 10.5C14.25 10.5 14.5 10.2812 14.5 10V4.65625L10.2188 8.21875C9.59375 8.71875 8.8125 9 8 9C7.15625 9 6.375 8.71875 5.75 8.21875L1.5 4.65625V10C1.5 10.2812 1.71875 10.5 2 10.5H14Z" fill="#D7E866"></path>
                  </svg>
                  <a href="mailto:office@racon360.com">office@racon360.com</a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-section__content contact-section__content--second">
            <form className="contact-section__from" id="contactForm" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="wie">{t('contact-form.label.help')}</label>
                <div style={{ position: 'relative', marginTop: '6px' }}>
                  <select name="wie" id="wie" className="custom-select" required>
                    <option value="">{t('contact-form.placeholder.select')}</option>
                    <option value="Demotermin">Demotermin</option>
                    <option value="Informationen">Weitere Informationen</option>
                    <option value="Support">Hilfe und Support</option>
                  </select>
                  <svg className="contact-section__form-svg" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6L8 10L12 6" stroke="#1F1F23" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
              </div>
              <div className="contact-section__form-flex">
                <div>
                  <label htmlFor="vorname">{t('contact-form.label.firstname')}</label>
                  <input type="text" name="vorname" id="vorname" required />
                </div>
                <div>
                  <label htmlFor="nachname">{t('contact-form.label.lastname')}</label>
                  <input type="text" name="nachname" id="nachname" required />
                </div>
                <div>
                  <label htmlFor="mail">{t('contact-form.label.email')}</label>
                  <input type="email" name="mail" id="mail" required />
                </div>
                <div>
                  <label htmlFor="telefon">{t('contact-form.label.phone')}</label>
                  <input type="tel" name="telefon" id="telefon" />
                </div>
              </div>
              <div>
                <label htmlFor="firma">{t('contact-form.label.company')}</label>
                <input type="text" name="firma" id="firma" />
              </div>
              <div>
                <label htmlFor="nachricht">{t('contact-form.label.message')}</label>
                <input type="text" name="nachricht" id="nachricht" required />
              </div>
              <p className="contact-section__from-text">
                {t('contact-form.privacy')}
              </p>
              <button type="submit" className="button button--lime" disabled={status.type === 'loading'}>
                {status.type === 'loading' ? status.message : t('contact-form.submit')}
                <span className="button--svg">
                  <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
                  </svg>
                </span>
              </button>
              {status.type && status.type !== 'loading' && (
                <div className={clsx('form-status', status.type)} style={{ color: status.type === 'success' ? '#2567e8' : '#ff4b4b', marginTop: '10px' }}>
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
