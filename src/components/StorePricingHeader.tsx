import { FaStore, FaInfoCircle } from "react-icons/fa";

export default function StorePricingHeader() {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4C107A]/10 bg-[#F5EEFA] px-5 py-2.5 text-sm font-bold text-[#4C107A]"
      >
        <FaStore className="text-[#82B440]" />
        باقات حلول التجارة والمتاجر الإلكترونية
      </div>

      <h2
        data-aos="fade-up"
        data-aos-delay="200"
        className="text-3xl font-black leading-relaxed text-[#21132B] sm:text-4xl lg:text-5xl"
      >
        باقات تصميم وبرمجة
        <span className="mt-2 block text-[#4C107A]">
          المتاجر الإلكترونية
        </span>
      </h2>

      <p
        data-aos="fade-up"
        data-aos-delay="300"
        className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base"
      >
        حلول متكاملة لبدء وتوسيع تجارتك الإلكترونية في السعودية
        باحترافية وسرعة تنفيذ.
      </p>

      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className="mt-6 flex items-start gap-3 rounded-2xl border border-[#4C107A]/10 bg-[#F5EEFA] p-4 text-right sm:p-5"
      >
        <FaInfoCircle className="mt-1 shrink-0 text-lg text-[#4C107A]" />

        <p className="text-xs font-medium leading-7 text-[#4C107A] sm:text-sm">
          <strong>توضيح هام للعملاء الكرام:</strong>
          عرض 399 ريال خاص بالمواقع التعريفية وصفحات الهبوط فقط.
          باقات المتاجر الإلكترونية أدناه مخصصة لعرض المنتجات،
          وسلات الشراء، والربط مع شركات الشحن وبوابات الدفع الإلكتروني.
        </p>
      </div>
    </div>
  );
}