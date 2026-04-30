'use client';

import React from 'react';

export default function NavSection() {
  const items = [
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Solutions',
      subtitle: 'Resilience is not optional',
      description: 'Our cybersecurity solutions are designed to strengthen your digital perimeter, protect sensitive data, and ensure regulatory compliance and brand trust.',
      features: ['Endpoint Protection & XDR', 'Zero Trust Architecture', 'Vulnerability Assessment (VAPT)'],
      img: '/images/cybersecurity_hero_card_1777468690258.png',
      imgMobile: '/images/cybersecurity_hero_card_1777468690258.png',
      reverse: true
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure & Cloud',
      subtitle: 'Secure & Scalable Backbone',
      description: 'We design high-performance environments that balance scalability with operational efficiency, whether on-premise, hybrid, or cloud native.',
      features: ['Network Architecture', 'Cloud Migration & Managed Services', 'Backup & Disaster Recovery'],
      img: '/images/cloud_infrastructure_card_1777468707406.png',
      imgMobile: '/images/cloud_infrastructure_card_1777468707406.png',
      reverse: false
    },
    {
      id: 'ai-automation',
      title: 'AI & Intelligent Automation',
      subtitle: 'Transition to Intelligent Ecosystems',
      description: 'By combining AI with RPA, we deliver operational speed, accuracy, and measurable efficiency across your organization.',
      features: ['Gen AI & LLM Solutions', 'Robotic Process Automation (RPA)', 'Predictive Insights & Analytics'],
      img: '/images/ai_automation_card_1777468723019.png',
      imgMobile: '/images/ai_automation_card_1777468723019.png',
      reverse: true
    },
    {
      id: 'enterprise-apps',
      title: 'Enterprise Applications',
      subtitle: 'Modernize & Integrate',
      description: 'We help businesses modernize applications, integrate platforms, and improve digital experiences through engineering excellence.',
      features: ['Dynamics 365 & Power Platform', 'Custom Application Development', 'Agile & DevSecOps'],
      img: '/images/enterprise_apps_card_1777468741485.png',
      imgMobile: '/images/enterprise_apps_card_1777468741485.png',
      reverse: false
    },
    {
      id: 'data-intelligence',
      title: 'Data Intelligence',
      subtitle: 'Data as a Strategic Asset',
      description: 'We transform raw information into actionable intelligence that drives informed decision-making and business growth.',
      features: ['Data Engineering & Architecture', 'Competitive Intelligence Dashboards', 'Governance & Compliance'],
      img: '/images/data_intelligence_card_1777468755888.png',
      imgMobile: '/images/data_intelligence_card_1777468755888.png',
      reverse: true
    },
    {
      id: 'managed-services',
      title: 'Managed IT & Hardware',
      subtitle: 'Proactive Support & Systems',
      description: 'Proactive IT management and enterprise-grade hardware sourced from trusted brands, backed by expert configuration.',
      features: ['Managed IT Support', 'Infrastructure Optimization', 'High Performance Workstations'],
      img: '/images/managed_it_hardware_card_1777468776173.png',
      imgMobile: '/images/managed_it_hardware_card_1777468776173.png',
      reverse: false
    },
    {
      id: 'digital-workplace',
      title: 'Digital Workplace Solutions',
      subtitle: 'Modernize Collaboration',
      description: 'Modern workplaces demand collaboration, mobility, and secure access. We equip your team with the tools to work together, anywhere.',
      features: ['Collaboration Platforms', 'Enterprise Content Management', 'Unified Communication'],
      img: '/images/enterprise_apps_card_1777468741485.png',
      imgMobile: '/images/enterprise_apps_card_1777468741485.png',
      reverse: true
    },
    {
      id: 'surveillance',
      title: 'Surveillance & Physical Security',
      subtitle: 'Complete Visibility & Control',
      description: 'Our advanced physical security solutions ensure you have eyes on your infrastructure at all times, integrated with smart access control.',
      features: ['CCTV Design & Installation', 'Access Control Systems', 'Compliance & Maintenance'],
      img: '/images/managed_it_hardware_card_1777468776173.png',
      imgMobile: '/images/managed_it_hardware_card_1777468776173.png',
      reverse: false
    },
    {
      id: 'dms',
      title: 'Document Management System',
      subtitle: 'Centralized Visibility',
      description: 'Manage enterprise documents with full control. Reduce paperwork, enhance compliance, and secure access across your organization.',
      features: ['Digital Operations', 'Role-Based Access Control', 'Cloud Database Integration'],
      img: '/images/data_intelligence_card_1777468755888.png',
      imgMobile: '/images/data_intelligence_card_1777468755888.png',
      reverse: true
    }
  ];

  return (
    <section className="nav-section" id="nav-section">
      <div className="container nav-section__container">
        <div className="nav-section__title-wrapper">
          <h3 className="h3">End-to-End Technology Solutions</h3>
          <p className="p1">We provide tailored technology solutions for modern organizations, empowering them to operate smarter, safer, and more efficiently.</p>
        </div>
        <div className="nav-section__content-wrapper">
          <div className="nav-section__content-left">
            <div className="nav-section__link-wrapper">
              {items.map((item) => (
                <a key={item.id} className="nav-section__link p1" href={`#${item.id}`}>
                  {item.id === 'cybersecurity' ? 'Cybersecurity' : 
                   item.id === 'infrastructure' ? 'Infrastructure' :
                   item.id === 'ai-automation' ? 'AI & Automation' :
                   item.id === 'enterprise-apps' ? 'Apps' :
                   item.id === 'data-intelligence' ? 'Data' : 
                   item.id === 'digital-workplace' ? 'Workplace' :
                   item.id === 'surveillance' ? 'Security' :
                   item.id === 'dms' ? 'DMS' : 'Managed IT'}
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
