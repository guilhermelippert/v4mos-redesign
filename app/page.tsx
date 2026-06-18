import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import NervousSystem from "@/components/NervousSystem";
import Features from "@/components/Features";
import PlatformTabs from "@/components/PlatformTabs";
import HowItWorks from "@/components/HowItWorks";
import LiveDashboard from "@/components/LiveDashboard";
import Stats from "@/components/Stats";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-ink text-bone overflow-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <NervousSystem />
      <Features />
      <PlatformTabs />
      <HowItWorks />
      <LiveDashboard />
      <Stats />
      <Pricing />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
