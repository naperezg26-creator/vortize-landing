import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Demo from "@/components/Demo";
import BentoBenefits from "@/components/BentoBenefits";
import HowItWorks from "@/components/HowItWorks";
import AgentsCatalog from "@/components/AgentsCatalog";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Demo />
      <BentoBenefits />
      <HowItWorks />
      <AgentsCatalog />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
