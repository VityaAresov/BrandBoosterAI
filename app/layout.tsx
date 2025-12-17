import type { Metadata } from "next";
import "./globals.css";

const title = "BrandBooster AI — всё гениальное просто";
const description = "Контент-платформа на AI с трендами, референсами и сценариями для быстрого роста в соцсетях.";
const baseUrl = "https://brandbooster.ai";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(baseUrl),
  openGraph: {
    title,
    description,
    url: baseUrl,
    type: "website",
    locale: "ru_RU",
    siteName: "BrandBooster AI"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BrandBooster AI",
    url: baseUrl,
    description,
    logo: `${baseUrl}/logo.png`
  };

  return (
    <html lang="ru">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-light text-dark">
        {children}
      </body>
    </html>
  );
}
