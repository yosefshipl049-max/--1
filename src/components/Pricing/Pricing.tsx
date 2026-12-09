
import PricingHeader from "./PricingHeader";
import PricingSwitch from "./PricingSwitch";
import PricingGrid from "./PricingGrid";
import PricingNote from "./PricingNote";

export default function Pricing() {
  return (
    <section
      id="pricing"
      dir="rtl"
      className="relative overflow-hidden bg-[#FAF8FC] px-[clamp(12px,calc(8.585vw_-_20.2px),100px)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div data-aos="fade-up" data-aos-delay="100">
          <PricingHeader />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <PricingSwitch />
        </div>

        <div data-aos="fade-up" data-aos-delay="300">
          <PricingGrid />
        </div>

        <div data-aos="zoom-in" data-aos-delay="400">
          <PricingNote />
        </div>
      </div>
    </section>
  );
}
