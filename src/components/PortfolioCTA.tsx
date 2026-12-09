
import {
  FaArrowLeft,
  FaCheckCircle,
  FaGlobe,
} from "react-icons/fa";

export default function PortfolioCTA() {
  return (
    <div className="relative mt-20 overflow-hidden rounded-[30px] bg-[#21132B] px-6 py-12 text-center sm:px-10 md:py-16">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#4C107A]/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#82B440]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#82B440]">
          <FaGlobe className="text-3xl" />
        </div>

        <h2 className="mt-7 text-2xl font-black leading-relaxed text-white sm:text-3xl md:text-4xl">
          هل تريد موقعاً بنفس هذه الجودة لنشاطك التجاري؟
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
          اختر باقتك الآن ابتداءً من 399 ريال فقط مع دومين
          واستضافة لسنة كاملة.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-white/80 sm:text-sm">
          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#82B440]" />
            دومين واستضافة سنة كاملة
          </span>

          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#82B440]" />
            تصميم متجاوب
          </span>
        </div>

        <a
          href="#lead-form"
          className="mt-9 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-black text-[#4C107A] shadow-lg transition hover:-translate-y-1 hover:bg-[#F5EEFA] sm:w-auto"
        >
          احجز موقعك الآن بـ 399 ر.س
          <FaArrowLeft />
        </a>

      </div>
    </div>
  );
}
