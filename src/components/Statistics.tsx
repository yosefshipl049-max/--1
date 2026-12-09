
export default function Statistics() {
  return (
    <section
      dir="rtl"
      className="border-t border-[#4C107A]/10 bg-white"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-10 sm:grid-cols-3 sm:px-10">

        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-center"
        >
          <p className="text-3xl font-black text-[#4C107A]">+24</p>
          <p className="mt-2 text-sm text-gray-500">
            مشروع تم تنفيذه
          </p>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className="text-center"
        >
          <p className="text-3xl font-black text-[#4C107A]">399 ر.س</p>
          <p className="mt-2 text-sm text-gray-500">
            بداية أسعار تصميم المواقع
          </p>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-center"
        >
          <p className="text-3xl font-black text-[#4C107A]">24/7</p>
          <p className="mt-2 text-sm text-gray-500">
            حلول رقمية ودعم لعملائنا
          </p>
        </div>

      </div>
    </section>
  );
}
