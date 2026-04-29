'use client';

import React from 'react';

export default function NavSection() {
  const items = [
    {
      id: 'dashboard',
      title: 'Zentrales Projekt-Dashboard',
      subtitle: 'Volle Kontrolle auf einen Blick',
      description: 'Behalten Sie den Überblick mit einem zentralen Dashboard, das alle wichtigen Kennzahlen, Projektfortschritte und anstehenden Aufgaben in Echtzeit anzeigt.',
      features: ['Echtzeit-Datenvisualisierung', 'Sofortiger Zugriff auf offene Aufgaben', 'Anpassbare Ansichten für verschiedene Rollen'],
      img: '/images/cards1.webp',
      imgMobile: '/images/cards11x.webp',
      reverse: true
    },
    {
      id: 'personalmanagement',
      title: 'Personal- & Teammanagement',
      subtitle: 'Organisieren, Zuweisen, Befähigen',
      description: 'Verwalten Sie Ihr gesamtes Team effizient – von der digitalen Personalakte über die Einsatzplanung bis hin zur Qualifikationsverwaltung.',
      features: ['Digitale Personalakten & Dokumentenmanagement', 'Intelligente Schicht- und Einsatzplanung', 'Schnelle Teambildung für Baustellenprojekte'],
      img: '/images/cards2.webp',
      imgMobile: '/images/cards21x.webp',
      reverse: false
    },
    {
      id: 'kontakt',
      title: 'Adress- & Kontaktverwaltung',
      subtitle: 'Der zentrale Hub für alle Partner',
      description: 'Strukturieren und verwalten Sie Geschäftspartner, Subunternehmer und Behörden an einem zentralen Ort für reibungslose Kommunikation.',
      features: ['Zentralisierte Partnerdatenbank', 'Einfacher Zugriff für alle berechtigten Teams', 'Effiziente Zusammenarbeit über Projekte hinweg'],
      img: '/images/cards3.webp',
      imgMobile: '/images/cards31x.webp',
      reverse: true
    },
    {
      id: 'bauvorhaben',
      title: 'Bauvorhaben & Projektsteuerung',
      subtitle: 'Planen, Verfolgen, Abschließen',
      description: 'Alle Bauvorhaben im Griff – mit leistungsstarken Tools für die Koordination, Dokumentation und Abnahme vor Ort.',
      features: ['Echtzeit-Statusverfolgung der Projekte', 'Integriertes Ticket-System für Mängel & Aufgaben', 'Lückenlose digitale Baudokumentation'],
      img: '/images/cards4.webp',
      imgMobile: '/images/cards41x.webp',
      reverse: false
    },
    {
      id: 'einkauf',
      title: 'Einkauf & Beschaffung',
      subtitle: 'Mehr Transparenz, weniger Aufwand',
      description: 'Optimieren Sie Ihren Beschaffungsprozess durch digitale Angebotsvergleiche, Lagerverwaltung und effiziente Subunternehmersteuerung.',
      features: ['Subunternehmer-Tracking mit Compliance-Check', 'Intelligente Lieferantenbewertung', 'Standortübergreifende Inventarverwaltung'],
      img: '/images/cards5.webp',
      imgMobile: '/images/cards51x.webp',
      reverse: true
    },
    {
      id: 'fuhrpark',
      title: 'Fuhrpark- & Maschinenmanagement',
      subtitle: 'Überwachen, Warten, Optimieren',
      description: 'Verwalten Sie Fahrzeuge, Maschinen und Werkzeuge mit einer integrierten Lösung für maximale Auslastung und Sicherheit.',
      features: ['Echtzeit-Tracking aller Betriebsmittel', 'Automatische Wartungserinnerungen & Dokumentation', 'KI-basierte Analyse von Tankkarten & Betriebskosten'],
      img: '/images/cards6.webp',
      imgMobile: '/images/cards61x.webp',
      reverse: false
    }
  ];

  return (
    <section className="nav-section">
      <div className="container nav-section__container">
        <div className="nav-section__title-wrapper">
          <h3 className="h3">Intelligente Module für das moderne Baugewerbe</h3>
          <p className="p1">Entdecke den vollen Funktionsumfang von BOLD, entwickelt um Arbeitsabläufe zu optimieren und dein gesamtes Team nahtlos zu vernetzen.</p>
        </div>
        <div className="nav-section__content-wrapper">
          <div className="nav-section__content-left">
            <div className="nav-section__link-wrapper">
              {items.map((item) => (
                <a key={item.id} className="nav-section__link p1" href={`#${item.id}`}>
                  {item.id === 'dashboard' ? 'Dashboard' : 
                   item.id === 'personalmanagement' ? 'Personal' :
                   item.id === 'kontakt' ? 'Kontakte' :
                   item.id === 'bauvorhaben' ? 'Projekte' :
                   item.id === 'einkauf' ? 'Einkauf' : 'Fuhrpark'}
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
