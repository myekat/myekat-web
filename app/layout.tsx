import type { Metadata, Viewport } from "next";
import { content, siteUrl } from "@/content/site";
import { Providers } from "@/components/Providers";
import "@primer/react-brand/lib/css/main.css";
import "./theme.css";

export const viewport: Viewport = { themeColor: "#fdeef0" };

export const metadata: Metadata = {
  title: content.seo.title,
  description: content.seo.description,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "website",
    locale: content.seo.locale,
    url: `${siteUrl}/`,
    siteName: content.business.name,
    title: content.seo.title,
    description: content.seo.description,
    images: [{ url: `${siteUrl}/share.jpg`, width: 1200, height: 630, alt: content.business.name }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={content.seo.language} data-color-mode="light">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
