import type { Metadata } from "next";
import { Sora, Figtree } from "next/font/google";
import "./globals.css";


const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "MindLabs Technologies | Where Technology Meets Trust",
  description: "Empowering organizations with secure, scalable, and modern IT solutions. Cybersecurity, IT Infrastructure, Cloud, AI, and more.",

};

import Script from "next/script";
import { Header, Footer, WhatsAppButton } from "@/components/shared";
import { ContactPopup } from "@/components/contact";
import SmoothScroll from "@/components/smooth-scroll";
import "lenis/dist/lenis.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                localStorage.removeItem('theme');
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
              } catch (e) {}
            `,
          }}
        />
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
        />
      </head>

      <body
        className={`${figtree.variable} ${sora.variable} antialiased bg-background text-foreground`}
      >
        <SmoothScroll>
          <div className="wrapper">
            <Header />
            <main className="page">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <ContactPopup />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
