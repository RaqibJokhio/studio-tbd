import HeroSection from "@/components/HeroSection";
import StatsStrip from "@/components/StatsStrip";
import Capabilities from "@/components/Capabilities";
import SelectedWork from "@/components/SelectedWork";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <Capabilities />
      <SelectedWork />
      <Process />
      <Contact />
      <Footer />
    </>
  );
}
