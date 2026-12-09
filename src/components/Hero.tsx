
import {
  FaArrowLeft,
  FaGlobe,
  FaShoppingBag,
  FaMobileAlt,
  FaServer,
  FaCheck,
  FaCode,
  FaChartLine,
} from "react-icons/fa";

const features = [
  "دومين .com واستضافة لمدة سنة",
  "لوحة تحكم عربية",
  "تصميم متجاوب مع جميع الشاشات",
  "دعم فني بعد التسليم",
];

export default function Hero() {
  return (
    <section dir="rtl" className="relative overflow-hidden bg-[#F5EEFA]">
      <div className="pointer-events-none absolute -top-32 left-0 h-96 w-96 rounded-full bg-[#4C107A]/10 blur-[100px]" />

      <div className="mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-14 px-5 py-20 md:px-10 lg:grid-cols-2 lg:gap-20 lg:py-24">

        {/* Content */}
        <div className="relative z-10">
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#4C107A]/10 bg-white px-5 py-3"
          >
            <span className="h-2 w-2 rounded-full bg-[#82B440]" />
            <span className="text-sm font-bold text-[#4C107A]">
              مؤسسة رواد الرقمية للدعاية والإعلان
            </span>
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="max-w-[650px] text-4xl font-black leading-[1.5] tracking-tight text-[#21132B] sm:text-5xl lg:text-[58px]"
          >
            نبني لمشروعك
            <span className="text-[#4C107A]"> حضورًا رقميًا </span>
            يليق بطموحك
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-6 max-w-[590px] text-base leading-9 text-[#65596D] md:text-lg"
          >
            نصمم المواقع والمتاجر الإلكترونية باحترافية تساعدك على الوصول
            لعملائك وتنمية أعمالك في المملكة العربية السعودية، بحلول رقمية
            متكاملة تبدأ من 399 ريال سعودي.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#lead-form"
              className="inline-flex items-center gap-3 rounded-xl bg-[#4C107A] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#4C107A]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#350B57]"
            >
              ابدأ مشروعك الآن
              <FaArrowLeft />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-3 rounded-xl border border-[#4C107A]/20 bg-white px-7 py-4 text-sm font-bold text-[#4C107A] transition hover:bg-[#F5EEFA]"
            >
              استعرض أعمالنا
            </a>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="mt-10 grid gap-x-6 gap-y-4 sm:grid-cols-2"
          >
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#39834D]">
                  <FaCheck size={11} />
                </span>
                <span className="text-sm font-semibold text-[#51445A]">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="absolute inset-8 rounded-full bg-[#4C107A]/15 blur-[90px]" />

          <div className="relative rounded-[30px] border border-white bg-white p-5 shadow-2xl shadow-[#4C107A]/10 sm:p-7">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <p className="font-black text-[#21132B]">
                  حلول رواد الرقمية
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  نبني حضورك الرقمي باحترافية
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5EEFA] text-[#4C107A]">
                <FaCode size={23} />
              </div>
            </div>

            <div className="mt-6 rounded-[24px] bg-[#21132B] p-6 text-white sm:p-8">
              <span className="text-xs font-bold text-[#D7B8F0]">
                حلول رقمية تناسب طموحك
              </span>

              <h2 className="mt-5 text-2xl font-black leading-relaxed sm:text-3xl">
                ابدأ حضورك الرقمي
                <span className="block text-[#C9A2E8]">
                  من المكان الصحيح
                </span>
              </h2>

              <p className="mt-4 text-sm leading-8 text-white/60">
                موقع احترافي يعكس هوية مشروعك، ويساعدك على الوصول إلى عملائك.
              </p>

              <div className="mt-8 flex items-end justify-between border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs text-white/50">
                    تصميم المواقع يبدأ من
                  </p>
                  <p className="mt-2 text-3xl font-black">
                    399 <span className="text-sm">ر.س</span>
                  </p>
                </div>

                <FaChartLine className="text-4xl text-[#C9A2E8]" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F5EEFA] p-5 transition hover:-translate-y-1">
                <FaGlobe className="text-2xl text-[#4C107A]" />
                <h3 className="mt-4 text-sm font-black text-[#21132B]">
                  تصميم المواقع
                </h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  مواقع احترافية للشركات والمؤسسات
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF2DC] p-5 transition hover:-translate-y-1">
                <FaShoppingBag className="text-2xl text-[#4C107A]" />
                <h3 className="mt-4 text-sm font-black text-[#21132B]">
                  المتاجر الإلكترونية
                </h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  حلول متكاملة للتجارة الإلكترونية
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-gray-100 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#39834D]">
                <FaMobileAlt />
              </div>

              <div>
                <p className="text-sm font-bold text-[#21132B]">
                  تصميم متجاوب
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  تجربة مميزة على جميع الأجهزة
                </p>
              </div>

              <div className="mr-auto">
                <FaServer className="text-xl text-[#4C107A]" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-3 hidden rounded-2xl border border-gray-100 bg-white px-6 py-4 shadow-xl sm:block md:-left-7">
            <p className="text-2xl font-black text-[#4C107A]">+24</p>
            <p className="mt-1 text-xs font-semibold text-gray-500">
              مشروع من أعمالنا
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
