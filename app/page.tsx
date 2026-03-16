import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Benefits from "@/components/sections/Benefits";
import Features from "@/components/sections/Features";
import AICopilot from "@/components/sections/AICopilot";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Benefits />
      <Features />
      <AICopilot />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
