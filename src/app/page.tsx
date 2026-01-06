"use client";
import { useLenis } from "@/hooks/useLenis";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import WhatWeBuild from "./components/sections/WhatWeBuild";
import SelectedWork from "./components/sections/SelectedWork";
import WhyInspoflex from "./components/sections/WhyInspoflex";
import CTA from "./components/sections/CTA";
import CommonProblems from "./components/sections/CommonProblem";
export default function Home() {
  useLenis();
  return (
  <div className="min-h-screen bg-background text-foreground">
      {/* Noise Overlay */}
      <div className="noise-overlay" />
      
      <Header />
      
      <main>
        <Hero />
        <CommonProblems />
        <WhyInspoflex />
        <WhatWeBuild />
        <SelectedWork />
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}
