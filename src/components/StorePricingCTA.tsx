
import {
  FaStore,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

export default function StorePricingCTA() {
  return (
    <div className="relative mt-10 overflow-hidden rounded-3xl bg-[#4C107A] px-6 py-10 text-center sm:px-10 sm:py-12 lg:px-14">
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full border-[30px] border-white/5" />
      <div className="pointer-events-none absolute -bottom-20 -right-16 h-56 w-56 rounded-full border-[35px] border-white/5" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#DCFCE7]">
          <FaStore />
        </div>

        <h3 className="text-2xl font-black leading-relaxed text-white sm:text-3xl lg:text-4xl">
          جاهز لإطلاق متجرك الإلكتروني؟
        </h3>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
          اختر الباقة المناسبة لنشاطك التجاري وابدأ رحلتك في
          التجارة الإلكترونية بحل متكامل يناسب طموحك.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-white/90 sm:text-sm">
          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#DCFCE7]" />
            حلول تناسب مختلف الأنشطة
          </span>

          <span className="flex items-center gap-2">
            <FaCheckCircle className="text-[#DCFCE7]" />
            دعم فني بعد التسليم
          </span>
        </div>

        <a
          href="#lead-form"
          className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#4C107A] transition-all hover:-translate-y-1 hover:bg-[#DCFCE7] sm:text-base"
        >
          ابدأ مشروع متجرك الآن
          <FaArrowLeft />
        </a>
      </div>
    </div>
  );
}
