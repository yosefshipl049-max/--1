
import {
  FaGlobe,
  FaMobileAlt,
  FaWhatsapp,
  FaSlidersH,
  FaChartLine,
  FaClock,
  FaArrowLeft,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    label: "مشمول مجاناً",
    title: "دومين .com واستضافة لمدة سنة",
    description:
      "نحجز لك نطاق .com الرسمي باسم نشاطك مع استضافة سحابية سريعة وآمنة وشهادة SSL مشمولة بدون رسوم مخفية.",
    icon: FaGlobe,
    color: "#4C107A",
    background: "#F5EEFA",
  },
  {
    id: 2,
    label: "Mobile-First",
    title: "متوافق 100% مع الجوال والتابلت",
    description:
      "تصميم متجاوب يعطي زائر الجوال تجربة تصفح سريعة وخفيفة تساعد على بقاء الزائر وتحويله إلى عميل.",
    icon: FaMobileAlt,
    color: "#16834A",
    background: "#DCFCE7",
  },
  {
    id: 3,
    label: "تحويل فوري",
    title: "أزرار واتساب واتصال مباشر",
    description:
      "أزرار تواصل سريعة تتيح لعميلك الوصول إليك بنقرة واحدة عبر الواتساب أو المكالمة الهاتفية.",
    icon: FaWhatsapp,
    color: "#16834A",
    background: "#DCFCE7",
  },
  {
    id: 4,
    label: "تحكم كامل",
    title: "لوحة تحكم عربية سهلة التعديل",
    description:
      "تحكّم في محتوى موقعك بنفسك، وعدّل النصوص والصور وأرقام التواصل والخدمات بسهولة دون خبرة برمجية.",
    icon: FaSlidersH,
    color: "#4C107A",
    background: "#F5EEFA",
  },
  {
    id: 5,
    label: "جاهزية إعلانية",
    title: "جاهز للربط مع بيكسلات الإعلانات",
    description:
      "بنية مهيأة للربط مع TikTok Pixel وSnapchat Pixel وMeta Pixel لقياس نتائج إعلاناتك بدقة.",
    icon: FaChartLine,
    color: "#B7791F",
    background: "#FAF2DC",
  },
  {
    id: 6,
    label: "التزام كامل",
    title: "تسليم سريع والتزام بالمواعيد",
    description:
      "نبدأ فور استلام بياناتك ونسلّمك موقعك جاهزاً للعمل خلال أيام عمل محددة مع دعم فني وإرشادي.",
    icon: FaClock,
    color: "#4C107A",
    background: "#F5EEFA",
  },
];

export default function FeaturesGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {features.map((feature, index) => {
        const Icon = feature.icon;

        return (
          <article
            key={feature.id}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 120}
            className="group relative overflow-hidden rounded-2xl border border-[#4C107A]/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#4C107A]/30 hover:shadow-[0_20px_50px_rgba(76,16,122,0.10)]"
          >
            <span className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[#F5EEFA] opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-60" />

            <div className="relative z-10">
              <div className="mb-7 flex items-center justify-between">
                <div
                  data-aos="zoom-in"
                  data-aos-delay="100"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                  style={{ backgroundColor: feature.background }}
                >
                  <Icon
                    className="text-2xl"
                    style={{ color: feature.color }}
                  />
                </div>

                <span
                  data-aos="fade-up"
                  data-aos-delay="150"
                  className="text-4xl font-black text-[#4C107A]/10"
                >
                  0{index + 1}
                </span>
              </div>

              <span
                data-aos="fade-up"
                data-aos-delay="200"
                className="mb-4 inline-block rounded-full px-3 py-1.5 text-xs font-bold"
                style={{
                  backgroundColor: feature.background,
                  color: feature.color,
                }}
              >
                {feature.label}
              </span>

              <h3
                data-aos="fade-up"
                data-aos-delay="250"
                className="mb-4 text-xl font-extrabold leading-8 text-[#21132B] transition-colors duration-300 group-hover:text-[#4C107A]"
              >
                {feature.title}
              </h3>

              <p
                data-aos="fade-up"
                data-aos-delay="300"
                className="text-sm leading-8 text-gray-500"
              >
                {feature.description}
              </p>

              <div
                data-aos="fade-up"
                data-aos-delay="350"
                className="mt-6 flex items-center gap-2 text-sm font-bold text-[#4C107A]"
              >
                <span>ميزة ضمن باقاتنا</span>
                <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-2" />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
