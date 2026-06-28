import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Fugtcheck from "@/components/Fugtcheck";
import Hero from "@/components/Hero";
import KompletAnlaeg from "@/components/KompletAnlaeg";
import Kontakt from "@/components/Kontakt";
import Navbar from "@/components/Navbar";
import OmOs from "@/components/OmOs";
import OnlineStyring from "@/components/OnlineStyring";
import Roerforing from "@/components/Roerforing";
import Serviceaftale from "@/components/Serviceaftale";
import StatStrip from "@/components/StatStrip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatStrip />
        <Fugtcheck />
        <KompletAnlaeg />
        <Roerforing />
        <OnlineStyring />
        <Serviceaftale />
        <FAQ />
        <OmOs />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
