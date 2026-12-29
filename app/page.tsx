import { site, services, faq } from "@/content/site";

const serif = "font-serif";
const cta = "inline-block rounded-full bg-brand px-8 py-4 font-semibold text-white hover:bg-brand-dark";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: site.description,
  url: `${site.url}/`,
  image: `${site.url}/og.jpg`,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "GR",
  },
  areaServed: "Πύργος Ηλείας",
  sameAs: [site.instagram],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="pb-24">
        <header className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className={`${serif} text-3xl text-brand`}>Κανείς μόνος του.</p>
          <h1 className={`${serif} mt-4 text-4xl font-semibold text-brand-dark sm:text-5xl`}>
            Φροντίδα ηλικιωμένων και ΑμεΑ στο σπίτι, στον Πύργο Ηλείας
          </h1>
          <p className="my-8">Με φροντίδα, σεβασμό και αγάπη, δίπλα σε κάθε άνθρωπο και την οικογένειά του.</p>
          <a className={cta} href={`tel:${site.phone}`}>Καλέστε {site.phoneLabel}</a>
        </header>

        <section aria-labelledby="services" className="mx-auto max-w-4xl px-6 py-12">
          <h2 id="services" className={`${serif} mb-8 text-3xl text-brand-dark`}>Οι υπηρεσίες μας</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-brand-dark">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          {site.showSubsidized && <p className="mt-6 font-semibold">Διαθέτουμε επιδοτούμενα πακέτα φροντίδας.</p>}
        </section>

        <section aria-labelledby="about" className="mx-auto max-w-3xl px-6 py-12">
          <h2 id="about" className={`${serif} mb-6 text-3xl text-brand-dark`}>Ποιοι είμαστε</h2>
          <p>
            Η «Φροντίδα στο σπίτι ΕΚΑΤ» είναι μια προσπάθεια με επίκεντρο τον άνθρωπο. Πιστεύουμε ότι κάθε
            άνθρωπος αξίζει να ζει με αξιοπρέπεια, ασφάλεια και ποιότητα ζωής, ανεξάρτητα από την ηλικία ή τις
            δυσκολίες που αντιμετωπίζει.
          </p>
          <p className="mt-4">
            Για εμάς η φροντίδα δεν είναι απλώς μια υπηρεσία. Είναι ενδιαφέρον, σεβασμός, κατανόηση και
            ανθρώπινη παρουσία.
          </p>
        </section>

        <section aria-labelledby="faq" className="mx-auto max-w-3xl px-6 py-12">
          <h2 id="faq" className={`${serif} mb-6 text-3xl text-brand-dark`}>Συχνές ερωτήσεις</h2>
          {faq.map((f) => (
            <details key={f.q} className="mb-3 rounded-xl bg-white p-4">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="bg-brand-dark px-6 pt-10 pb-28 text-center text-white sm:pb-10">
        <p>{site.name} · Πύργος Ηλείας</p>
        <p>
          <a className="underline" href={`tel:${site.phone}`}>{site.phoneLabel}</a> ·{" "}
          <a className="underline" href={site.instagram} rel="noopener">Instagram</a>
        </p>
      </footer>

      <a className={`${cta} fixed inset-x-4 bottom-4 text-center sm:hidden`} href={`tel:${site.phone}`}>
        Καλέστε μας
      </a>
    </>
  );
}
