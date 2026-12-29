"use client";

import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { FaqSection } from "./FaqSection";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function Landing() {
  return (
    <>
      <SiteHeader />
      {/* A new feature is a new section file, added here and to nav.items in site.json. */}
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
