
import { FaTags } from "react-icons/fa";

export default function PricingHeader() {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4C107A]/10 bg-[#F5EEFA] px-5 py-2.5 text-sm font-bold text-[#4C107A]"
      >
        <FaTags className="text-[#82B440]" />
        أسعار واضحة بدون مصاريف مخفية
      </div>

      <h2
        data-aos="fade-up"
        data-aos-delay="200"
        className="text-3xl font-black leading-relaxed text-[#21132B] sm:text-4xl lg:text-5xl"
      >
        باقات تصميم المواقع
        <span className="mt-2 block text-[#4C107A]">
          التعريفية
        </span>
      </h2>

      <p
        data-aos="fade-up"
        data-aos-delay="300"
        className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base"
      >
        باقات متكاملة للمواقع التعريفية وصفحات الهبوط،
        صُممت لتناسب احتياجات نشاطك التجاري وتساعدك على
        الانطلاق بحضور رقمي احترافي.
      </p>

      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FAF2DC] px-4 py-3 text-xs font-semibold leading-6 text-[#85621D] sm:text-sm"
      >
        <span className="text-base">!</span>
        عرض 399 ريال خاص بالمواقع التعريفية فقط.
      </div>
    </div>
  );
}
