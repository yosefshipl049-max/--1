
import Hero from "../components/Hero";
import Statistics from "../components/Statistics";
import LivePreview from "../components/LivePreview";
import Portfolio from "../components/Portfolio";
import Features from "../components/Features/Features";
import Pricing from "../components/Pricing/Pricing";
import StorePricing from "../components/StorePricing";
import LeadForm from "../components/LeadForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Statistics />
      <LivePreview />
      <Portfolio />
      <Features />
      <Pricing />
      <StorePricing />
      <LeadForm />
    </>
  );
}
