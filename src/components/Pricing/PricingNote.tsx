
import {
  FaGlobe,
  FaShieldAlt,
  FaServer,
  FaInfoCircle,
} from "react-icons/fa";

const benefits = [
  {
    icon: FaGlobe,
    title: "دومين .com مجاني",
    description: "لمدة سنة كاملة",
  },
  {
    icon: FaServer,
    title: "استضافة سحابية",
    description: "سريعة وآمنة لمدة سنة",
  },
  {
    icon: FaShieldAlt,
    title: "شهادة SSL",
    description: "حماية واتصال آمن",
  },
];

export default function PricingNote() {
  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-[#4C107A]/10 bg-white">
      <div className="grid grid-cols-1 divide-y divide-[#4C107A]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="flex items-center gap-4 p-5 sm:justify-center sm:p-6"
            >
              <div
                data-aos="zoom-in"
                data-aos-delay="100"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-xl text-[#16834A]"
              >
                <Icon />
              </div>

              <div>
                <h4
                  data-aos="fade-up"
                  data-aos-delay="150"
                  className="text-sm font-extrabold text-[#21132B]"
                >
                  {benefit.title}
                </h4>

                <p
                  data-aos="fade-up"
                  data-aos-delay="200"
                  className="mt-1 text-xs text-gray-500"
                >
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay="200"
        className="flex items-start gap-3 border-t border-[#4C107A]/10 bg-[#F5EEFA] px-5 py-4"
      >
        <FaInfoCircle className="mt-1 shrink-0 text-[#4C107A]" />

        <p className="text-xs leading-7 text-[#4C107A] sm:text-sm">
          الدومين (.com) والاستضافة السحابية وشهادة SSL مشمولة مجاناً
          للسنة الأولى كاملة في جميع باقات تصميم المواقع التعريفية.
          الأسعار لا تشمل ضريبة القيمة المضافة بنسبة 15%.
        </p>
      </div>
    </div>
  );
}
