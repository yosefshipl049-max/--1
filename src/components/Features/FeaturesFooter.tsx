
import {
  FaShieldAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaAward,
} from "react-icons/fa";

const guarantees = [
  "جودة تقنية عالية",
  "تجربة مستخدم احترافية",
  "تسليم مطابق للمواصفات",
];

export default function FeaturesFooter() {
  return (
    <div className="relative mt-10 overflow-hidden rounded-3xl bg-[#21132B] px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
      <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#4C107A]/40 blur-3xl" />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-[#D8B9F0]"
          >
            <FaShieldAlt />
            التزامنا هو ضمان نجاحك
          </div>

          <h3
            data-aos="fade-up"
            data-aos-delay="200"
            className="max-w-2xl text-2xl font-black leading-relaxed text-white sm:text-3xl lg:text-4xl"
          >
            ضمان تسليم مطابق
            <span className="text-[#C99BEA]"> للمواصفات</span>
          </h3>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-4 max-w-2xl text-sm leading-8 text-white/65 sm:text-base"
          >
            نلتزم بتسليم موقعك وفق أعلى معايير الجودة التقنية وتجربة
            المستخدم، ليكون جاهزاً لتمثيل نشاطك التجاري باحترافية.
          </p>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {guarantees.map((item, index) => (
              <div
                key={item}
                data-aos="zoom-in"
                data-aos-delay={400 + index * 100}
                className="flex items-center gap-2 text-sm font-medium text-white/80"
              >
                <FaCheckCircle className="shrink-0 text-[#82B440]" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-center">
          <div
            data-aos="zoom-in"
            data-aos-delay="200"
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-3xl text-[#C99BEA]"
          >
            <FaAward />
          </div>

          <a
            data-aos="fade-up"
            data-aos-delay="300"
            href="https://ruaadsa.vercel.app/#lead-form"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#4C107A] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#F5EEFA] sm:w-auto"
          >
            اختر باقتك وابدأ الآن
            <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
          </a>

          <span
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-xs text-white/45"
          >
            خطوتك الأولى نحو حضور رقمي أقوى
          </span>
        </div>
      </div>
    </div>
  );
}
