import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Products } from "@/components/sections/Products";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#E5E6EA] selection:bg-[#0EA5FF]/25 selection:text-white relative">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Core Services */}
      <Services />

      {/* Client Projects & Portfolio */}
      <Projects />

      {/* Proprietary SaaS Platforms */}
      <Products />

      {/* Beta / Early Access Waitlist Program */}
      <EarlyAccess />

      {/* Why Orbítica (Technical Pillars) */}
      <WhyUs />

      {/* 4-Step Agile Work Process */}
      <Process />

      {/* About & Narrative */}
      <About />

      {/* Contact & Quote Inquiries */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
