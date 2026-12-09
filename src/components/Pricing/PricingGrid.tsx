
import {
  FaCheckCircle,
  FaClock,
  FaFileAlt,
  FaPalette,
  FaHeadset,
  FaStar,
  FaArrowLeft,
} from "react-icons/fa";

const plans = [
  {
    id: 1,
    name: "باقة الانطلاقة",
    audience: "المشاريع الناشئة والأنشطة الصغيرة والمستقلين",
    price: "399",
    oldPrice: "650",
    description:
      "الحل الاقتصادي المثالي لبدء حضور رقمي موثوق بتكلفة مدروسة ومميزات متكاملة.",
    pages: "حتى 5 صفحات تعريفية",
    duration: "3 - 5 أيام عمل",
    recommended: false,
    features: [
      "موقع تعريفي متكامل يصل إلى 5 صفحات",
      "تصميم احترافي من قالب متميز قابل للتخصيص",
      "دومين .com مجاناً لمدة سنة كاملة",
      "استضافة سحابية سريعة وآمنة لمدة سنة",
      "لوحة تحكم لإدارة وتحديث محتواك بسهولة",
      "تصميم متوافق بنسبة 100% مع الجوال والتابلت",
      "زر محادثة واتساب مباشر",
      "زر اتصال هاتفي سريع بنقرة واحدة",
      "نموذج تواصل واستفسار أساسي",
    ],
    revisions: "جولتان من التعديلات",
    support: "دعم فني لمدة 14 يوماً",
  },
  {
    id: 2,
    name: "باقة الأعمال",
    audience: "الشركات والمؤسسات التجارية والخدمية",
    price: "899",
    oldPrice: "1400",
    description:
      "تصميم مخصص يعكس هويتك البصرية بدقة مع تهيئة لمحركات البحث وأدوات التحليل.",
    pages: "حتى 8 صفحات مخصصة",
    duration: "3 - 5 أيام عمل",
    recommended: true,
    features: [
      "جميع مميزات باقة الانطلاقة كاملة",
      "تصميم احترافي حتى 8 صفحات مخصصة",
      "تصميم مخصص بالكامل للهوية البصرية لعلامتك",
      "نموذج مخصص لطلب عروض أسعار واستقبال الطلبات",
      "تهيئة SEO أساسية للظهور في محركات البحث",
      "ربط احترافي مع Google Analytics 4",
      "تحسين واجهات وتجربة المستخدم (UI/UX)",
      "دعم فني وصيانة لمدة 30 يوماً بعد التسليم",
    ],
    revisions: "3 جولات من التعديلات",
    support: "دعم فني لمدة 30 يوماً",
  },
  {
    id: 3,
    name: "باقة الاحتراف",
    audience: "الشركات التي تعتمد على الحملات الإعلانية والمبيعات",
    price: "1699",
    oldPrice: "2800",
    description:
      "منظومة تسويقية متكاملة مصممة لتحقيق أعلى معدل تحويل من الإعلانات المدفوعة.",
    pages: "حتى 12 صفحة متكاملة",
    duration: "3 - 5 أيام عمل",
    recommended: false,
    features: [
      "جميع مميزات باقة الأعمال بالكامل",
      "تطوير ما يصل إلى 12 صفحة متكاملة",
      "صفحتا هبوط (Landing Pages) مخصصتان للإعلانات",
      "ربط TikTok Pixel لتتبع الحملات الإعلانية",
      "ربط Meta Pixel (Instagram & Facebook)",
      "ربط Snapchat Pixel المخصص",
      "ربط أدوات تحليل الأداء المتقدمة",
      "نماذج استقبال طلبات متعددة ومحسّنة للتحويل",
      "لوحة متابعة العملاء المحتملين",
      "دعم فني وأولوية استجابة لمدة 60 يوماً",
    ],
    revisions: "تعديلات مرنة خلال فترة التنفيذ",
    support: "دعم فني وأولوية استجابة لمدة 60 يوماً",
  },
];

export default function PricingGrid() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan, index) => (
        <article
          key={plan.id}
          data-aos="fade-up"
          data-aos-delay={index * 150}
          className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(76,16,122,0.12)] ${
            plan.recommended
              ? "border-2 border-[#4C107A] shadow-[0_12px_40px_rgba(76,16,122,0.10)]"
              : "border-[#4C107A]/10 shadow-sm"
          } ${
            index === 2
              ? "md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full"
              : ""
          }`}
        >
          {plan.recommended && (
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="flex items-center justify-center gap-2 bg-[#4C107A] px-4 py-3 text-sm font-bold text-white"
            >
              <FaStar className="text-[#E9C46A]" />
              الخيار المرشح للمؤسسات
            </div>
          )}

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            {/* Plan title */}
            <div className="mb-5">
              <h3
                data-aos="fade-up"
                data-aos-delay="100"
                className="text-2xl font-black text-[#21132B]"
              >
                {plan.name}
              </h3>

              <p
                data-aos="fade-up"
                data-aos-delay="150"
                className="mt-3 min-h-[48px] text-sm leading-7 text-gray-500"
              >
                {plan.audience}
              </p>
            </div>

            {/* Price */}
            <div
              data-aos="zoom-in"
              data-aos-delay="200"
              className="mb-5 rounded-2xl bg-[#F5EEFA] p-5"
            >
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-[#4C107A] sm:text-5xl">
                    {plan.price}
                  </span>
                  <span className="text-sm font-bold text-[#4C107A]">
                    ريال
                  </span>
                </div>

                <span className="mb-1 text-sm text-gray-400 line-through">
                  {plan.oldPrice} ريال
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-gray-500">
                غير شامل ضريبة القيمة المضافة (15%)
              </p>
            </div>

            {/* Description */}
            <p
              data-aos="fade-up"
              data-aos-delay="250"
              className="mb-6 text-sm leading-8 text-gray-600"
            >
              {plan.description}
            </p>

            {/* Duration and pages */}
            <div className="mb-6 grid grid-cols-1 gap-3">
              <div
                data-aos="fade-up"
                data-aos-delay="300"
                className="flex items-center gap-3 rounded-xl border border-[#4C107A]/10 p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5EEFA] text-[#4C107A]">
                  <FaClock />
                </div>

                <div>
                  <span className="block text-xs text-gray-400">
                    مدة التنفيذ
                  </span>
                  <span className="mt-1 block text-sm font-bold text-[#21132B]">
                    {plan.duration}
                  </span>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="350"
                className="flex items-center gap-3 rounded-xl border border-[#4C107A]/10 p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5EEFA] text-[#4C107A]">
                  <FaFileAlt />
                </div>

                <div>
                  <span className="block text-xs text-gray-400">
                    حجم الموقع
                  </span>
                  <span className="mt-1 block text-sm font-bold text-[#21132B]">
                    {plan.pages}
                  </span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4
                data-aos="fade-up"
                data-aos-delay="400"
                className="mb-5 flex items-center gap-2 text-base font-extrabold text-[#21132B]"
              >
                <FaCheckCircle className="text-[#82B440]" />
                محتويات الباقة
              </h4>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    data-aos="fade-up"
                    data-aos-delay={Math.min(featureIndex * 50, 250)}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-600"
                  >
                    <FaCheckCircle className="mt-1.5 shrink-0 text-[#82B440]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Revisions and support */}
            <div className="mt-auto space-y-3 border-t border-[#4C107A]/10 pt-5">
              <div
                data-aos="fade-up"
                data-aos-delay="150"
                className="flex items-start gap-3 text-sm text-gray-600"
              >
                <FaPalette className="mt-1 shrink-0 text-[#4C107A]" />
                <span>{plan.revisions}</span>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="200"
                className="flex items-start gap-3 text-sm text-gray-600"
              >
                <FaHeadset className="mt-1 shrink-0 text-[#4C107A]" />
                <span>{plan.support}</span>
              </div>
            </div>

            {/* Booking button */}
            <a
              data-aos="zoom-in"
              data-aos-delay="250"
              href="#lead-form"
              className={`group/button mt-7 flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-extrabold transition-all duration-300 ${
                plan.recommended
                  ? "bg-[#4C107A] text-white shadow-lg shadow-[#4C107A]/20 hover:bg-[#37105A]"
                  : "border border-[#4C107A] bg-white text-[#4C107A] hover:bg-[#4C107A] hover:text-white"
              }`}
            >
              احجز {plan.name}
              <FaArrowLeft className="transition-transform duration-300 group-hover/button:-translate-x-1" />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
