import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer, FloatingAction } from "@/components/layout/footer";
import { Hero, SocialProof } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { Pricing } from "@/components/sections/pricing";
import { Portfolio } from "@/components/sections/portfolio";
import { Testimonials, FAQ } from "@/components/sections/testimonials";
import { Insights } from "@/components/sections/insights";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F0E8] overflow-x-hidden selection:bg-gold selection:text-black">
      <Navbar />
      <Hero />
      <SocialProof />
      <Services />
      <About />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <Insights />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingAction />
    </main>
  );
}
