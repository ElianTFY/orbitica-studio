import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { CallToAction } from "@/components/sections/CallToAction";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative selection:bg-[#0EA5FF]/25 selection:text-white">
      {/* Fixed Sticky Navigation with Theme Toggle */}
      <Navbar />

      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trust Indicators */}
        <TrustBadges />

        {/* 3. Core Services (Web, E-commerce, Systems, POS, Loyalty, Automation) */}
        <Services />

        {/* 4. Portfolio & Products (White Grail, LicorHouse CR, Orbítica POS, Orbítica Loyalty) */}
        <Projects />

        {/* 5. Why Choose Orbítica Studio (6 Differentiators) */}
        <WhyUs />

        {/* 6. 6-Step Work Process */}
        <Process />

        {/* 7. About Orbítica Studio */}
        <About />

        {/* 8. Pre-Footer Call To Action */}
        <CallToAction />

        {/* 9. Contact & Quote Request Form */}
        <Contact />
      </main>

      {/* 10. Footer with Legal Modals & Official Channels */}
      <Footer />
    </div>
  );
}
