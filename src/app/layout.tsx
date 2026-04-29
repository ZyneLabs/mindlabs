import type { Metadata } from "next";
import { Inter, Sora, Roboto } from "next/font/google";
import "./globals.css";
import "@/styles/style.css";
import "@/styles/css2.css";
import "@/styles/swiper-bundle.min.css";
import "@/styles/swiper-bundle.min_1.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MindLabs Technologies | Where Technology Meets Trust",
  description: "Empowering organizations with secure, scalable, and modern IT solutions. Cybersecurity, IT Infrastructure, Cloud, AI, and more.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sora.variable} ${roboto.variable} flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
