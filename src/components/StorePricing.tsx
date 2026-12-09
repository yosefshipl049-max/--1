import StorePricingHeader from "./StorePricingHeader";
import StorePricingGrid from "./StorePricingGrid";
import StorePricingNote from "./StorePricingNote";
import StorePricingCTA from "./StorePricingCTA";

export default function StorePricing() {
  return (
    <section
      id="store-pricing"
      dir="rtl"
      className="relative overflow-hidden bg-[#FAF8FC] px-[clamp(12px,calc(8.585vw_-_20.2px),100px)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div data-aos="fade-up" data-aos-delay="100">
          <StorePricingHeader />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <StorePricingGrid />
        </div>

        <div data-aos="fade-up" data-aos-delay="300">
          <StorePricingNote />
        </div>

        <div data-aos="zoom-in" data-aos-delay="400">
          <StorePricingCTA />
        </div>
      </div>
    </section>
  );
}