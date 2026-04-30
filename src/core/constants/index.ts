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
    text: 'To equip enterprises with resilient cybersecurity frameworks and modern infrastructure solutions that enable sustainable growth.',
    button: 'Read More',
    img: '/images/our_mission_corporate.png',
    icon: 'Flag'
  },
  {
    title: 'Our Vision',
    text: 'To become a trusted innovation partner in Information Technology, Cybersecurity, Cloud, and Intelligent Automation across the region.',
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
