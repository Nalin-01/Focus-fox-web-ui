import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PrecisionEngineered from "@/components/PrecisionEngineered";
import MobileExperienceSection from "@/components/MobileExperienceSection";
import DesktopSuite from "@/components/DesktopSuite";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import DemoModal from "@/components/DemoModal";

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6DFB8] text-[#15191A] font-body selection:bg-[#FF6B00] selection:text-white">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      
      <main>
        <Hero
          onOpenContact={() => setContactOpen(true)}
          onOpenDemo={() => setDemoOpen(true)}
        />
        <PrecisionEngineered onOpenContact={() => setContactOpen(true)} />
        <MobileExperienceSection />
        <DesktopSuite />
        <CTASection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
