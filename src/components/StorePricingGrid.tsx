import {
  FaCheckCircle,
  FaClock,
  FaShoppingBag,
  FaWhatsapp,
  FaStore,
  FaCrown,
  FaHeadset,
  FaArrowLeft,
  FaEdit,
  FaBoxOpen,
} from "react-icons/fa";

const plans = [
  {
    id: "whatsapp-store",
    name: "متجر بدون بوابة دفع",
    audience:
      "الأنشطة التي تفضل استقبال الطلبات عبر واتساب أو الدفع عند الاستلام",
    label: "للبدء السريع وعرض المنتجات",
    price: "١٬٠٠٠",
    priceNote: "سعر نهائي للخدمة بدون عمولات مبيعات",
    description:
      "متجر إلكتروني احترافي لعرض المنتجات واستقبال الطلبات وتفاصيل الشراء مباشرة بدون دفع إلكتروني.",
    duration: "4 - 6 أيام عمل",
    capacity: "عرض غير محدود للمنتجات",
    features: [
      "متجر إلكتروني احترافي متكامل لعرض منتجاتك",
      "تقسيم المنتجات إلى فئات وأقسام وتصنيفات واضحة",
      "سلة مشتريات وتجهيز كامل لتفاصيل الطلب",
      "إرسال تفاصيل الفاتورة والطلب تلقائياً إلى واتساب",
      "لوحة تحكم سهلة لإضافة وتعديل المنتجات والأسعار",
      "دومين .com واستضافة سحابية سنة كاملة مجاناً",
      "تصميم متوافق بنسبة 100% مع الجوال والتابلت",
      "ربط بيكسل تيك توك وميتا لتتبع الزوار والطلبات",
    ],
    revisions: "جولتان من التعديلات",
    support: "دعم فني لمدة 30 يوماً",
    icon: FaWhatsapp,
    button: "احجز متجر بدون بوابة دفع",
  },
  {
    id: "salla-store",
    name: "متجر على منصة سلة",
    audience:
      "التجار وأصحاب المشاريع الراغبين في متجر معتمد على منصة سلة",
    label: "المنصة الأوسع انتشاراً بالسعودية",
    price: "١٬٥٠٠",
    priceNote: "يشمل تهيئة وبناء المتجر فقط (لا يشمل اشتراك سلة)",
    description:
      "تهيئة وبناء وتصميم متجرك على منصة سلة السعودية مع ضبط خيارات الشحن والمدفوعات.",
    duration: "4 - 6 أيام عمل",
    capacity: "متجر متكامل بجميع أقسامه",
    features: [
      "تهيئة وتصميم واجهة متجر سلة بالهوية البصرية لعلامتك",
      "تصميم بنرات ترويجية وأيقونات مخصصة للمتجر",
      "ضبط بوابات الدفع الإلكتروني (مدى، Apple Pay، فيزا، تابي/تمارا)",
      "ضبط وتفعيل شركات الشحن والتوصيل المتوافقة مع سلة",
      "إضافة وتنسيق أول 20 منتج مع الصور والأوصاف الاحترافية",
      "ربط الدومين الخاص وإعدادات توثيق وتراخيص المتجر",
      "ربط بيكسل تيك توك وسناب شات وميتا عبر سلة",
      "السعر يشمل التهيئة والبناء فقط ولا يشمل اشتراك منصة سلة",
    ],
    revisions: "3 جولات من التعديلات",
    support: "دعم فني لمدة 30 يوماً",
    icon: FaStore,
    button: "احجز متجر على منصة سلة",
    featured: true,
  },
  {
    id: "custom-store",
    name: "متجر خاص مع بوابة دفع",
    audience:
      "البراندات والمشاريع الكبيرة الباحثة عن استقلالية تامة",
    label: "تحكم كامل واستقلالية بدون عمولات",
    price: "٣٬٥٠٠",
    priceNote: "سعر نهائي للخدمة بدون عمولات مبيعات",
    description:
      "متجر ببرمجة وتصميم خاص مع سلة تسوق كاملة وإمكانية الربط ببوابة دفع إلكتروني بدون أي عمولات شهرية على مبيعاتك.",
    duration: "7 - 10 أيام عمل",
    capacity: "متجر وبرمجة خاصة متكاملة",
    features: [
      "برمجة وتصميم خاص 100% دون الاعتماد على منصات خارجية",
      "سلة مشتريات وصفحة إتمام الطلب (Checkout) فائقة السرعة",
      "إمكانية الربط المباشر ببوابة الدفع الإلكتروني المعتمدة",
      "لوحة تحكم متطورة لإدارة المنتجات، المخزون، والطلبات",
      "تقارير وإحصائيات مفصلة للمبيعات وسلوك العملاء",
      "بدون أي عمولات مبيعات أو اشتراكات شهرية متكررة للمنصات",
      "ربط متقدم لبيكسلات الإعلانات (TikTok, Meta, Google Analytics)",
      "شهادة أمان SSL متقدمة واستضافة سحابية عالية الأداء",
      "دعم فني وضمان برمجي لمدة 60 يوماً بعد الإطلاق",
    ],
    revisions: "تعديلات مرنة خلال فترة التنفيذ",
    support: "دعم فني وأولوية استجابة لمدة 60 يوماً",
    icon: FaCrown,
    button: "احجز متجر خاص مع بوابة دفع",
  },
];

export default function StorePricingGrid() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan, index) => {
        const Icon = plan.icon;

        return (
          <article
            key={plan.id}
            data-aos="fade-up"
            data-aos-delay={index * 150}
            className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
              plan.featured
                ? "border-[#4C107A] shadow-lg shadow-[#4C107A]/10"
                : "border-gray-100"
            } ${
              index === 2
                ? "md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full"
                : ""
            }`}
          >
            {plan.featured && (
              <div
                data-aos="fade-down"
                data-aos-delay="100"
                className="absolute left-0 top-0 rounded-br-2xl bg-[#4C107A] px-4 py-2 text-xs font-bold text-white"
              >
                الخيار المميز
              </div>
            )}

            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="mb-5 flex items-center gap-3"
            >
              <div
                data-aos="zoom-in"
                data-aos-delay="200"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F5EEFA] text-xl text-[#4C107A]"
              >
                <Icon />
              </div>

              <div>
                <h3
                  data-aos="fade-up"
                  data-aos-delay="200"
                  className="text-lg font-black text-[#21132B]"
                >
                  {plan.name}
                </h3>
                <p
                  data-aos="fade-up"
                  data-aos-delay="250"
                  className="mt-1 text-xs leading-6 text-gray-500"
                >
                  {plan.audience}
                </p>
              </div>
            </div>

            <div
              data-aos="zoom-in"
              data-aos-delay="200"
              className="mb-5 rounded-2xl bg-[#FAF8FC] p-4"
            >
              <p className="mb-2 text-sm font-bold text-[#4C107A]">
                {plan.label}
              </p>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-[#21132B]">
                  {plan.price}
                </span>
                <span className="text-sm font-bold text-gray-500">
                  ريال
                </span>
              </div>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                {plan.priceNote}
              </p>
            </div>

            <p
              data-aos="fade-up"
              data-aos-delay="250"
              className="mb-5 text-sm leading-8 text-gray-600"
            >
              {plan.description}
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mb-5 grid grid-cols-1 gap-3 rounded-2xl border border-gray-100 p-4"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#21132B]">
                <FaClock className="shrink-0 text-[#4C107A]" />
                {plan.duration}
              </div>

              <div className="flex items-center gap-2 text-sm font-bold text-[#21132B]">
                <FaBoxOpen className="shrink-0 text-[#4C107A]" />
                {plan.capacity}
              </div>
            </div>

            <div className="mb-5">
              <h4
                data-aos="fade-up"
                data-aos-delay="300"
                className="mb-4 flex items-center gap-2 font-black text-[#21132B]"
              >
                <FaShoppingBag className="text-[#4C107A]" />
                محتويات ومميزات الباقة:
              </h4>

              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={feature}
                    data-aos="fade-up"
                    data-aos-delay={Math.min(featureIndex * 50, 250)}
                    className="flex items-start gap-2 text-sm leading-7 text-gray-600"
                  >
                    <FaCheckCircle className="mt-1 shrink-0 text-[#82B440]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mb-6 mt-auto space-y-3 rounded-2xl bg-[#F5EEFA]/70 p-4"
            >
              <p className="flex items-center gap-2 text-xs font-bold text-[#4C107A]">
                <FaEdit className="shrink-0" />
                {plan.revisions}
              </p>

              <p className="flex items-center gap-2 text-xs font-bold text-[#4C107A]">
                <FaHeadset className="shrink-0" />
                {plan.support}
              </p>
            </div>

            <a
              data-aos="zoom-in"
              data-aos-delay="350"
              href="#lead-form"
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-4 text-sm font-extrabold transition-colors ${
                plan.featured
                  ? "bg-[#4C107A] text-white hover:bg-[#21132B]"
                  : "bg-[#F5EEFA] text-[#4C107A] hover:bg-[#4C107A] hover:text-white"
              }`}
            >
              {plan.button}
              <FaArrowLeft />
            </a>
          </article>
        );
      })}
    </div>
  );
}