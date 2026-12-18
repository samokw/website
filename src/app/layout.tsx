import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SceneTransitions } from "./component/scene";
import Navbar from "./component/navbar";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";

const sans = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={sans.className}>
      <body className="antialiased">
        <div className="min-h-screen">
          <Navbar />
          <main className="site-main">
            {children}
            <SceneTransitions />
            <Analytics />
            <SpeedInsights />
          </main>
        </div>
      </body>
    </html>
  );
}
