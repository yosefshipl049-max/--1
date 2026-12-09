
import { FaStore, FaArrowLeft } from "react-icons/fa";

export default function PricingSwitch() {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay="100"
      className="mb-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#4C107A]/10 bg-white p-5 shadow-sm sm:flex-row sm:px-7"
    >
      <div className="text-center sm:text-right">
        <h3
          data-aos="fade-up"
          data-aos-delay="150"
          className="text-base font-extrabold text-[#21132B] sm:text-lg"
        >
          تبحث عن حل مختلف لنشاطك؟
        </h3>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-1 text-sm leading-7 text-gray-500"
        >
          نوفر أيضاً حلولاً متكاملة لإنشاء المتاجر الإلكترونية.
        </p>
      </div>

      <a
        data-aos="zoom-in"
        data-aos-delay="250"
        href="#store-pricing"
        className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#4C107A] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#37105A] hover:shadow-lg hover:shadow-[#4C107A]/20 sm:w-auto"
      >
        <FaStore className="text-lg" />
        باقات المتاجر الإلكترونية
        <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
      </a>
    </div>
  );
}