"use client";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ProblemSolution from "@/components/ProblemSolution";
import Products from "@/components/Products";
import WhyThisBrand from "@/components/WhyThisBrand";
import Author from "@/components/Author";
import Testimonials from "@/components/Testimonials";
import LeadCapture from "@/components/LeadCapture";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  useScrollAnimation();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <ProblemSolution />
        <Products />
        <WhyThisBrand />
        <Author />
        <Testimonials />
        <LeadCapture />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
