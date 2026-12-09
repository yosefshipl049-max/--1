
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
      <div data-aos="fade-down">
        <Hero />
      </div>

      <div data-aos="fade-up">
        <Statistics />
      </div>

      <div data-aos="fade-down">
        <LivePreview />
      </div>

      <div data-aos="fade-up">
        <Portfolio />
      </div>

      <div data-aos="fade-down">
        <Features />
      </div>

      <div data-aos="fade-up">
        <Pricing />
      </div>

      <div data-aos="fade-down">
        <StorePricing />
      </div>

      <div data-aos="fade-up">
        <LeadForm />
      </div>
    </>
  );
}
