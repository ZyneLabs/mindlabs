export interface Industry {
  slug: string;
  title: string;
  description: string;
  image: string;
  details: string;
  features: string[];
}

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
