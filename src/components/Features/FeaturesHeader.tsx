
import { FaStar } from "react-icons/fa";

export default function FeaturesHeader() {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4C107A]/10 bg-[#F5EEFA] px-5 py-2.5 text-sm font-bold text-[#4C107A]"
      >
        <FaStar className="text-[#82B440]" />
        كل ما تحتاجه لإطلاق موقعك بنجاح
      </div>

      <h2
        data-aos="fade-up"
        data-aos-delay="200"
        className="text-3xl font-black leading-relaxed text-[#21132B] sm:text-4xl lg:text-5xl"
      >
        مميزات تجعل موقعك يبني
        <span className="mt-2 block text-[#4C107A]">
          ثقة العملاء ويضاعف مبيعاتك
        </span>
      </h2>

      <p
        data-aos="fade-up"
        data-aos-delay="300"
        className="mx-auto mt-6 max-w-2xl text-base leading-9 text-gray-500 md:text-lg"
      >
        بنينا باقاتنا لتمنح صاحب النشاط السعودي حلاً شاملاً وجاهزاً للعمل بدون
        تكاليف إضافية أو تعقيد.
      </p>
    </div>
  );
}
