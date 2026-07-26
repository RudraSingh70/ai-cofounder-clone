import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import FeatureTabs from "@/components/FeatureTabs";
import FounderProjects from "@/components/FounderProjects";
import DetailedFeatures from "@/components/DetailedFeatures";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ivory-200 text-charcoal-500 overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TestimonialMarquee />
        <FeatureTabs />
        <FounderProjects />
        <DetailedFeatures />
        <FAQAccordion />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
