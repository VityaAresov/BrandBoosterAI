import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://brandbooster-ai.vercel.app";

export const metadata: Metadata = {
  title: "BrandBooster AI — всё гениальное просто.",
  description:
    "Современный AI-сервис с ежедневными трендами и референсами вирусных видео: больше охватов, подписчиков и просмотров в соцсетях.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "BrandBooster AI — всё гениальное просто.",
    description:
      "Ежедневные идеи и референсы вирусных видео под твою нишу. Расти в соцсетях без лишних часов поиска трендов.",
    url: siteUrl,
    siteName: "BrandBooster AI",
    locale: "ru_RU",
    type: "website",
  },
  alternates: {
    canonical: siteUrl,
  },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BrandBooster AI",
  url: siteUrl,
  logo: `${siteUrl}/logo.svg`,
  sameAs: ["https://viksproduction.com"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
