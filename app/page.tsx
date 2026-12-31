import { Landing } from "@/components/Landing";
import { content, siteUrl } from "@/content/site";

const { business, seo } = content;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: business.name,
  description: seo.description,
  url: `${siteUrl}/`,
  image: `${siteUrl}/share.jpg`,
  telephone: business.phone,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.region,
    addressCountry: business.country,
  },
  areaServed: business.area,
  sameAs: [business.instagram],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Landing />
    </>
  );
}
