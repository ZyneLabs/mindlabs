import type { Metadata } from "next";
import { Inter, Sora, Roboto } from "next/font/google";
import "./globals.css";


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

};

import { Header, Footer } from "@/components/shared";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sora.variable} ${roboto.variable} antialiased`}
      >
        <div className="wrapper">
          <Header />
          <main className="page">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
