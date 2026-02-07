import React from "react";
import HeroSection from "../components/hero/HeroSection";
import AboutSection from "../components/about/AboutSection";
import LessonsSection from "../components/lessons/LessonsSection";
import TripsSection from "../components/trips/TripsSection";
import PricingSection from "../components/pricing/PricingSection";
import FamilySection from "../components/family/FamilySection";
import WaitlistSection from "../components/waitlist/WaitlistSection";

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <AboutSection />
      <LessonsSection />
      <TripsSection />
      <PricingSection />
      <FamilySection />
      <WaitlistSection />
    </div>
  );
}