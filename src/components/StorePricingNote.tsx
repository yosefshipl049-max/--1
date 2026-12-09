import {
  FaGraduationCap,
  FaCheckCircle,
  FaCreditCard,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

const notes = [
  {
    icon: FaGraduationCap,
    title: "تدريب كامل على إدارة المتجر",
    description:
      "تسليم احترافي مع تدريب كامل على إدارة المنتجات واستقبال طلبات العملاء.",
  },
  {
    icon: FaCheckCircle,
    title: "تسليم احترافي",
    description:
      "نحرص على تسليم متجرك بعد التجهيز والمراجعة والتأكد من جاهزيته للعمل.",
  },
  {
    icon: FaCreditCard,
    title: "خيارات دفع مرنة وميسرة",
    description:
      "خيارات دفع مرنة لتسهيل بدء مشروعك الإلكتروني.",
  },
];

export default function StorePricingNote() {
  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {notes.map((note, index) => {
          const Icon = note.icon;

          return (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                data-aos="zoom-in"
                data-aos-delay="150"
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5EEFA] text-lg text-[#4C107A]"
              >
                <Icon />
              </div>

              <h3
                data-aos="fade-up"
                data-aos-delay="200"
                className="mb-2 font-extrabold text-[#21132B]"
              >
                {note.title}
              </h3>

              <p
                data-aos="fade-up"
                data-aos-delay="250"
                className="text-sm leading-7 text-gray-500"
              >
                {note.description}
              </p>
            </div>
          );
        })}
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="200"
        className="mt-6 flex flex-col items-center gap-3 rounded-2xl bg-[#21132B] px-5 py-6 text-center sm:flex-row sm:justify-center sm:text-right"
      >
        <FaShieldAlt className="shrink-0 text-2xl text-[#82B440]" />

        <p className="text-sm font-semibold leading-7 text-white">
          هدفنا تسليمك متجراً إلكترونياً جاهزاً لإدارة منتجاتك واستقبال طلبات عملائك بثقة.
        </p>

        <FaHeadset className="hidden shrink-0 text-xl text-[#82B440] sm:block" />
      </div>
    </div>
  );
}