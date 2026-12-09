
import { useState } from "react";
import { FaDesktop, FaMobileAlt } from "react-icons/fa";

type Device = "desktop" | "mobile" | "both";

export default function LivePreview() {
  const [device, setDevice] = useState<Device>("both");

  const devices = [
    {
      id: "both" as Device,
      label: "العرض المزدوج",
    },
    {
      id: "desktop" as Device,
      label: "كمبيوتر",
    },
    {
      id: "mobile" as Device,
      label: "جوال",
    },
  ];

  return (
    <section
      id="live-preview"
      dir="rtl"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span
            data-aos="fade-up"
            data-aos-delay="100"
            className="inline-flex items-center gap-2 rounded-full bg-[#F5EEFA] px-5 py-2.5 text-sm font-bold text-[#4C107A]"
          >
            <span className="h-2 w-2 rounded-full bg-[#82B440]" />
            أعمالنا على أرض الواقع
          </span>

          <h2
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-6 text-3xl font-black leading-relaxed text-[#21132B] sm:text-4xl lg:text-5xl"
          >
            عرض حي للمواقع المنفذة
            <span className="block text-[#4C107A]">بواسطة المؤسسة</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="mx-auto mt-5 max-w-2xl text-base leading-9 text-gray-500 md:text-lg"
          >
            شاهد كيف سيظهر نشاطك على الجوال والكمبيوتر، تصاميم متناسقة وفائقة
            السرعة مصممة لراحة العميل ورفع نسبة التواصل المباشر.
          </p>
        </div>

        {/* Preview Card */}
        <div
          data-aos="zoom-in"
          data-aos-delay="100"
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[30px] border border-[#4C107A]/10 bg-[#F5EEFA] p-5 shadow-xl shadow-[#4C107A]/5 md:p-10"
        >
          {/* Controls */}
          <div className="mb-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="text-center sm:text-right">
              <p
                data-aos="fade-up"
                data-aos-delay="150"
                className="text-lg font-black text-[#21132B]"
              >
                معاينة الموقع
              </p>

              <p
                data-aos="fade-up"
                data-aos-delay="250"
                className="mt-2 text-sm text-gray-500"
              >
                تجربة تصميم المواقع على مختلف الأجهزة
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="350"
              className="flex flex-wrap items-center justify-center gap-2 rounded-xl bg-white p-2"
            >
              {devices.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDevice(item.id)}
                  aria-pressed={device === item.id}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                    device === item.id
                      ? "bg-[#4C107A] text-white shadow-md"
                      : "text-[#4C107A] hover:bg-[#F5EEFA]"
                  }`}
                >
                  {item.id === "both" ? (
                    <>
                      <FaDesktop />
                      <FaMobileAlt />
                    </>
                  ) : item.id === "desktop" ? (
                    <FaDesktop />
                  ) : (
                    <FaMobileAlt />
                  )}

                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Device Preview */}
          <div
            className={`flex min-h-[430px] items-center justify-center gap-8 overflow-hidden rounded-2xl bg-[#21132B] px-4 py-10 sm:px-8 ${
              device === "both" ? "flex-col xl:flex-row" : "flex-col"
            }`}
          >
            {/* Desktop */}
            {(device === "desktop" || device === "both") && (
              <div
                data-aos="zoom-in"
                data-aos-delay="150"
                className={`w-full min-w-0 transition-all duration-300 ${
                  device === "both"
                    ? "max-w-[750px] xl:flex-1"
                    : "max-w-[850px]"
                }`}
              >
                <div className="rounded-t-2xl border-[5px] border-b-0 border-[#38313D] bg-white p-2 shadow-2xl sm:rounded-t-3xl sm:border-[9px] sm:border-b-0 sm:p-3">
                  <div className="mb-3 flex items-center gap-1.5 px-2">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    <div className="mr-3 h-5 flex-1 rounded-md bg-gray-100" />
                  </div>

                  <div className="flex h-[190px] flex-col items-center justify-center bg-[#F5EEFA] sm:h-[290px]">
                    <FaDesktop
                      data-aos="zoom-in"
                      data-aos-delay="250"
                      className="text-4xl text-[#4C107A] sm:text-6xl"
                    />

                    <p
                      data-aos="fade-up"
                      data-aos-delay="300"
                      className="mt-4 text-sm font-black text-[#21132B] sm:text-xl"
                    >
                      موقعك بصورة احترافية
                    </p>

                    <p
                      data-aos="fade-up"
                      data-aos-delay="400"
                      className="mt-2 text-xs text-gray-500"
                    >
                      تجربة متكاملة على الكمبيوتر
                    </p>
                  </div>
                </div>

                <div className="mx-auto h-3 w-[30%] rounded-b-md bg-[#38313D]" />
                <div className="mx-auto h-2 w-[45%] rounded-b-xl bg-[#27222D]" />
              </div>
            )}

            {/* Mobile */}
            {(device === "mobile" || device === "both") && (
              <div
                data-aos="zoom-in"
                data-aos-delay="250"
                className={`w-[190px] min-w-[190px] shrink-0 transition-all duration-300 ${
                  device === "both" ? "xl:w-[190px]" : "w-[210px] min-w-[210px]"
                }`}
              >
                <div className="rounded-[35px] border-[8px] border-[#38313D] bg-white p-2 shadow-2xl">
                  <div className="mx-auto mb-3 h-2 w-12 rounded-full bg-[#38313D]" />

                  <div
                    className={`flex flex-col items-center justify-center rounded-[25px] bg-[#FAF2DC] ${
                      device === "both" ? "h-[320px]" : "h-[380px]"
                    }`}
                  >
                    <FaMobileAlt
                      data-aos="zoom-in"
                      data-aos-delay="350"
                      className="text-5xl text-[#4C107A]"
                    />

                    <p
                      data-aos="fade-up"
                      data-aos-delay="400"
                      className="mt-5 text-sm font-black text-[#21132B]"
                    >
                      تصميم متجاوب
                    </p>

                    <p
                      data-aos="fade-up"
                      data-aos-delay="500"
                      className="mt-2 px-4 text-center text-xs leading-6 text-gray-500"
                    >
                      تجربة مميزة وسهلة على الجوال
                    </p>
                  </div>

                  <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-[#38313D]" />
                </div>
              </div>
            )}
          </div>

          {/* Bottom */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-8 text-center"
          >
            <p className="text-sm leading-7 text-gray-600">
              تصميم متناسق يمنح زوار موقعك تجربة مميزة على جميع الأجهزة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
