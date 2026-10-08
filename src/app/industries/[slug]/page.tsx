import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INDUSTRIES } from "@/core/constants";
import { IndustryDetailClient } from "@/components/industries";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    return {
      title: "Industry Not Found | MindLabs Technologies",
    };
  }

  if (slug === "corporate-government") {
    return {
      title: "Corporate & Government IT Solutions | MindLabs Technologies",
      description: "Secure, compliant IT infrastructure, cybersecurity, and managed services for enterprises and government entities across the UAE. 24x7 SOC.",
    };
  }

  return {
    title: `${industry.title} IT Solutions | MindLabs Technologies`,
    description: industry.description,
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  return <IndustryDetailClient industry={industry} />;
}
