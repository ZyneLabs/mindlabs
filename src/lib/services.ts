export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
  detailedContent?: string;
}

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
    icon: "App",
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
    icon: "BarChart",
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
    icon: "Settings",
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
