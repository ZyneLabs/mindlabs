import { Service, Industry, Testimonial } from '../types';


export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "MindLabs has been a crucial partner in securing our digital infrastructure. Their expertise in cybersecurity and cloud ecosystems is unparalleled in the region.",
    author: "Director of IT",
    role: "Govt & PSC",
    company: "Dubai World Trade Center",
    image: "/images/strategic_expertise_us_1777468846673.png"
  },
  {
    id: 2,
    quote: "The team at MindLabs understands the unique operational realities of real estate. Their scalable IT solutions have significantly improved our efficiency.",
    author: "CTO",
    role: "Real Estate",
    company: "Danube Group",
    image: "/images/mission_vision_us_1777468862412.png"
  },
  {
    id: 3,
    quote: "Transitioning to intelligent, automated ecosystems was seamless with MindLabs. Their AI & RPA solutions delivered measurable efficiency for our operations.",
    author: "Head of Operations",
    role: "FoodTech",
    company: "Kitopi",
    image: "/images/cybersecurity_hero_card_1777468690258.png"
  }
];

export const SERVICES: Service[] = [
  {
    slug: "cybersecurity-solutions",
    title: "Cybersecurity Solutions",
    description: "Strengthen your digital perimeter, protect sensitive data, and ensure regulatory compliance in an evolving threat landscape.",
    icon: "Shield",
    features: [
      "Endpoint Protection & XDR",
      "Email Security & Anti-Phishing",
      "Next-Gen Firewalls (NGFW)",
      "Zero Trust Architecture",
      "Identity & Access Management",
      "SOC Enablement"
    ],
    image: "/images/mission_vision_us_1777468862412.png",
    detailedContent: "Our cybersecurity solutions are designed to strengthen your digital perimeter, protect sensitive data, and ensure regulatory compliance and brand trust. We offer Vulnerability Assessment & Penetration Testing (VAPT), GRC Framework Implementation, and Red Team & Blue Team Exercises."
  },
  {
    slug: "infrastructure-cloud",
    title: "Infrastructure & Cloud",
    description: "Secure, high-performance environments that balance scalability with operational efficiency across on-premise, hybrid, or cloud-native setups.",
    icon: "Cloud",
    features: [
      "Hybrid & Public Cloud Deployment",
      "Private Cloud Infrastructure",
      "Network Architecture",
      "Server Virtualisation",
      "Backup & Disaster Recovery",
      "Cloud Migration"
    ],
    image: "/images/strategic_expertise_us_1777468846673.png",
    detailedContent: "We design and implement secure, high-performance infrastructure environments. Our focus is to build a resilient IT backbone that supports performance, flexibility, and long-term growth."
  },
  {
    slug: "ai-automation",
    title: "AI & Intelligent Automation",
    description: "Transition from manual processes to intelligent, automated ecosystems delivering speed, accuracy, and measurable efficiency.",
    icon: "Zap",
    features: [
      "AI / ML Solutions",
      "Gen AI & LLMs",
      "Robotic Process Automation (RPA)",
      "Intelligent Analytics",
      "Business Process Automation"
    ],
    image: "/images/govt_public_sector_industry_new_1777473095832.png",
    detailedContent: "By combining Artificial Intelligence with Robotic Process Automation, we deliver operational speed and accuracy. Our automation programs are designed to reduce repetitive workloads and minimize errors."
  },
  {
    slug: "enterprise-applications",
    title: "Enterprise Applications",
    description: "Modernize applications, integrate platforms, and improve digital experiences through agile engineering.",
    icon: "AppWindow",
    features: [
      "Dynamics 365 CRM",
      "Dynamics Business Central",
      "Power Platform & Low Code",
      "Agile & DevSecOps",
      "Mobile App Development"
    ],
    image: "/images/corporate_enterprises_industry_1777472956655.png",
    detailedContent: "We help businesses modernize applications, integrate platforms, and improve digital experiences. From CRM solutions to custom application engineering and MDM."
  },
  {
    slug: "data-intelligence",
    title: "Data Intelligence & Analytics",
    description: "Transform raw information into actionable intelligence that drives informed decision-making.",
    icon: "BarChart3",
    features: [
      "Data Engineering",
      "Competitive Intelligence",
      "Business Dashboards",
      "Performance Insights",
      "Data Governance"
    ],
    image: "/images/retail_ecommerce_industry_new_1777472979277.png",
    detailedContent: "Data is a strategic asset when structured and interpreted correctly. We provide comprehensive data analytics, reporting, and forecasting services."
  },
  {
    slug: "digital-workplace",
    title: "Digital Workplace Solutions",
    description: "Modern workplace platforms demanding collaboration, mobility, and secure access.",
    icon: "Monitor",
    features: [
      "Collaboration Platforms",
      "DMS & Record Management",
      "Enterprise Content Management",
      "Secure Remote Access",
      "Employee Experience Platforms"
    ],
    image: "/images/healthcare_education_industry_1777472995743.png",
    detailedContent: "Enable seamless collaboration and secure access with our modern workplace solutions, including unified communication and virtual meeting platforms."
  },
  {
    slug: "managed-it-cloud",
    title: "Managed IT and Cloud Services",
    description: "Proactive IT management designed to reduce downtime and improve performance.",
    icon: "Settings2",
    features: [
      "Cloud Migration & Deployment",
      "Backup & Disaster Recovery",
      "Remote Monitoring (RMM)",
      "Managed IT Support",
      "Infrastructure Optimisation"
    ],
    image: "/images/strategic_expertise_us_1777468846673.png",
    detailedContent: "Our managed services provide proactive oversight and support to ensure your IT operations remain uninterrupted and optimized for peak performance."
  },
  {
    slug: "hardware-peripherals",
    title: "Hardware & IT Peripherals",
    description: "Enterprise-grade IT hardware sourced from globally trusted brands with expert configuration.",
    icon: "Cpu",
    features: [
      "High-Performance Workstations",
      "Enterprise Servers & Storage",
      "Smart Boards & Interactive Displays",
      "Meeting Room Solutions",
      "Networking Equipment"
    ],
    image: "/images/corporate_enterprises_industry_1777472956655.png",
    detailedContent: "We supply and configure enterprise-grade hardware from globally trusted brands, ensuring authenticity, rapid delivery, and dependable after-sales support."
  },
  {
    slug: "surveillance-security",
    title: "Surveillance and Physical Security",
    description: "Advanced physical security solutions ensuring complete visibility and control.",
    icon: "Camera",
    features: [
      "CCTV Design & Installation",
      "Access Control Systems",
      "Video Monitoring",
      "Compliance & Maintenance"
    ],
    image: "/images/mission_vision_us_1777468862412.png",
    detailedContent: "Our advanced physical security solutions provide comprehensive monitoring and control, protecting your facilities with cutting-edge surveillance technology."
  }
];

export const INDUSTRIES: Industry[] = [
  {
    slug: "government-public-sector",
    title: "Government & Public Sector",
    description: "Supporting public entities with high-security compliant digital ecosystems and secure data governance.",
    image: "/images/govt_public_sector_industry_new_1777473095832.png",
    details: "We support diverse public entities with tailored IT and cybersecurity solutions that address regulatory frameworks and operational demands.",
    features: ["Security Compliance", "Digital Governance", "Public Service Portals", "Secure Data Storage"]
  },
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    description: "Resilient frameworks designed for the high-stakes modern financial landscape.",
    image: "/images/banking_finance_industry_new_1777473114043.png",
    details: "Sector-specific expertise to design compliant, scalable, and secure solutions for real-time financial operations.",
    features: ["FinTech Security", "Compliance Frameworks", "High-Performance Systems", "Fraud Prevention"]
  },
  {
    slug: "corporate-enterprises",
    title: "Corporate Enterprises",
    description: "Scalable IT infrastructure and cloud solutions for sustainable organizational growth.",
    image: "/images/corporate_enterprises_industry_1777472956655.png",
    details: "Empowering businesses with modern infrastructure that scales with their digital transformation goals.",
    features: ["Cloud Migration", "Managed IT Services", "Workflow Integration", "Resilient Infrastructure"]
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description: "Future-ready technology ecosystems for modern learning and clinical operations.",
    image: "/images/healthcare_education_industry_1777472995743.png",
    details: "Supporting healthcare providers with secure data management and integrated clinical systems.",
    features: ["Patient Data Security", "Clinical Workflows", "Telehealth Infrastructure", "Compliance Management"]
  },
  {
    slug: "retail-ecommerce",
    title: "Retail & Ecommerce",
    description: "Empowering modern retail brands with intelligent automation and customer insights.",
    image: "/images/retail_ecommerce_industry_new_1777472979277.png",
    details: "Providing retail-specific technology that bridges physical and digital operations for enhanced customer experiences.",
    features: ["Omnichannel Security", "Customer Analytics", "Inventory Management", "Digital Transformation"]
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Strategic Expertise',
    text: 'We align technology with your business objectives, delivering solutions that solve real operational challenges.',
    button: 'Start Journey',
    img: '/images/strategic_expertise_us_1777468846673.png',
    icon: 'Target'
  },
  {
    title: 'Client-First Approach',
    text: 'We prioritize transparency, responsiveness, and long-term relationships built on trust and reliability.',
    button: 'Start Journey',
    img: '/images/contact_us_premium_1777468930318.png',
    icon: 'Heart'
  },
  {
    title: 'Security Focused',
    text: 'We adopt industry best practices and evolving standards to ensure your data and infrastructure remain protected.',
    button: 'Start Journey',
    img: '/images/cybersecurity_hero_card_1777468690258.png',
    icon: 'Shield'
  },
  {
    title: 'Innovation',
    text: 'Future-ready technologies that keep you ahead of the curve. Whether it’s AI or market intelligence, we’ve got you covered.',
    button: 'Start Journey',
    img: '/images/mission_vision_us_1777468862412.png',
    icon: 'Zap'
  }
];

export const MISSION_VISION = [
  {
    title: 'Our Mission',
    text: 'To maximize shareholders’ value by providing profitable and high quality IT Solutions to customers, to ensure that employees get both professional and financial rewards, to incorporate business processes that adhere to industry standards',
    button: 'Read More',
    img: '/images/our_mission_corporate.png',
    icon: 'Flag'
  },
  {
    title: 'Our Vision',
    text: 'To become the Leader in the Middle Eastern Region as a Provider of IT Solutions & Services and to evolve and elevate as one of the leading IT System integration company in this region.',
    button: 'Read More',
    img: '/images/mission_vision_us_1777468862412.png',
    icon: 'Eye'
  }
];

export const STATS = [
  { label: 'Founded', value: '2018' },
  { label: 'Global Offices', value: '3+' },
  { label: 'Industries Served', value: '7+' },
  { label: 'Experts', value: '50+' },
];

export const HOW_WE_WORK: import('../types').StackedCard[] = [
  {
    title: 'Advisory',
    text: 'We begin with strategic consulting and digital roadmap development, understanding your unique operational realities to chart a clear path forward.',
    button: 'Learn More',
    img: '/images/strategic_expertise_us_1777468846673.png',
    icon: 'Compass',
    features: ['Technology Assessment', 'Digital Roadmap', 'Risk Analysis']
  },
  {
    title: 'Design',
    text: 'Architecting secure and scalable IT ecosystems tailored to your business, ensuring every component aligns with your growth trajectory.',
    button: 'Learn More',
    img: '/images/cloud_infrastructure_card_1777468707406.png',
    icon: 'PenTool',
    features: ['Solution Architecture', 'Security Blueprint', 'Scalability Planning']
  },
  {
    title: 'Deploy',
    text: 'Professional implementation and seamless integration with minimal disruption to your operations, backed by rigorous testing and validation.',
    button: 'Learn More',
    img: '/images/ai_automation_card_1777468723019.png',
    icon: 'Rocket',
    features: ['Agile Implementation', 'Seamless Integration', 'Quality Assurance']
  },
  {
    title: 'Manage',
    text: '24/7 managed services and proactive IT support ensuring your systems run at peak performance with industry-leading uptime.',
    button: 'Learn More',
    img: '/images/enterprise_apps_card_1777468741485.png',
    icon: 'Settings',
    features: ['24/7 Monitoring', 'Proactive Support', 'Incident Management']
  },
  {
    title: 'Optimize',
    text: 'Continuous automation and performance improvement through data-driven insights, keeping you ahead in an ever-evolving technology landscape.',
    button: 'Learn More',
    img: '/images/data_intelligence_card_1777468755888.png',
    icon: 'TrendingUp',
    features: ['Performance Tuning', 'Process Automation', 'Innovation Pipeline']
  }
];

export const PARTNERS: import('../types').Partner[] = [
  { name: 'Epson', logo: 'https://mindlabs-me.com/galimg/05082021041058Epson_logo_.png' },
  { name: 'Huawei', logo: 'https://mindlabs-me.com/galimg/05082021041152Huawei-Logo.png' },
  { name: 'SonicWall', logo: 'https://mindlabs-me.com/galimg/18072021111820sonic.jpg' },
  { name: 'Fortinet', logo: 'https://mindlabs-me.com/galimg/18072021111840fortinetlogo.jpg' },
  { name: 'ESET', logo: 'https://mindlabs-me.com/galimg/18072021111857esetlogo.jpg' },
  { name: 'Lenovo', logo: 'https://mindlabs-me.com/galimg/18072021111914lenovologo.jpg' },
  { name: 'Veeam', logo: 'https://mindlabs-me.com/galimg/18072021111927veeamlogo.jpg' },
  { name: 'Skolaro', logo: 'https://mindlabs-me.com/galimg/18072021111946skolarologo.jpg' },
  { name: 'Honeywell', logo: 'https://mindlabs-me.com/galimg/18072021112013honey-well.jpg' },
  { name: 'Zebra', logo: 'https://mindlabs-me.com/galimg/18072021112025zebra.jpg' },
];

export const CLIENTS: import('../types').Client[] = [
  { name: 'Client 1', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d95daf130e42903d6b7_Marssys_Logo2.avif' },
  { name: 'Client 2', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d996e8147656fe2eb30_Marssys_Logo6.avif' },
  { name: 'Client 3', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d96099ae70015e73c40_Marssys_Logo12.avif' },
  { name: 'Client 4', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d959c39a586696d33d4_Marssys_Logo9.avif' },
  { name: 'Client 5', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d9b6e8147656fe2ec90_Marssys_Logo17.avif' },
  { name: 'Client 6', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d96f58f0af212b6fcaf_Marssys_Logo11.avif' },
  { name: 'Client 7', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d98bdb58fa5b11977f2_Marssys_Logo3.avif' },
  { name: 'Client 8', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d9b9abfc598110fc0c2_Marssys_Logo18.avif' },
  { name: 'Client 9', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d9bd98fff7fb4388d29_Marssys_Logo14.avif' },
  { name: 'Client 10', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d99478d21dacd357237_Marssys_Logo10.avif' },
  { name: 'Client 11', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d9970167da36f9fb629_Marssys_Logo7.avif' },
  { name: 'Client 12', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d991612da9029a37aa3_Marssys_Logo8.avif' },
  { name: 'Client 13', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d98cbdf58de49aeb0cd_Marssys_Logo.avif' },
  { name: 'Client 14', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d9870167da36f9fb597_Marssys_Logo19.avif' },
  { name: 'Client 15', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d962ec0178a45447a7a_Marssys_Logo5.avif' },
  { name: 'Client 16', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d9610d0a2a59e6e5690_Marssys_Logo15.avif' },
  { name: 'Client 17', logo: 'https://cdn.prod.website-files.com/6729eae0154a20ef2bdc33de/679b5d956e8147656fe2e355_Marssys_Logo4.avif' },
];
