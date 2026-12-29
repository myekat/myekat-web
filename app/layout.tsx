import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/noto-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    locale: "el_GR",
    url: `${site.url}/`,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: `${site.url}/og.jpg`, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#b8475a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <body className="bg-cream text-ink font-sans text-lg">{children}</body>
    </html>
  );
}
