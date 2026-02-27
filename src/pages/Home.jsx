import Hero from "../components/Hero";
import ServicesSection from "../components/Services";
import Industries from "../components/Industries";
import CTA from "../components/CTA";
import Founder from "../components/Founder";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <Industries />
      <Founder />
      <CTA />
    </>
  );
}