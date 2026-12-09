
import FeaturesHeader from "./FeaturesHeader";
import FeaturesGrid from "./FeaturesGrid";
import FeaturesFooter from "./FeaturesFooter";

export default function Features() {
  return (
    <section
      id="features"
      dir="rtl"
      className="relative overflow-hidden bg-[#FAF8FC] px-[clamp(12px,calc(8.585vw_-_20.2px),100px)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <FeaturesHeader />

        <FeaturesGrid />

        <FeaturesFooter />
      </div>
    </section>
  );
}
