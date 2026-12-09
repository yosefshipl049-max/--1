
import { FaCalendarCheck } from "react-icons/fa6";

export default function Navbar() {
  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 border-b border-[#4C107A]/10 bg-white/90 shadow-[0_4px_25px_rgba(76,16,122,0.04)] backdrop-blur-xl"
    >
      <nav className="mx-auto flex min-h-[82px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">

        {/* Brand */}
        <a href="/" className="group flex shrink-0 items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5EEFA] p-1.5 transition duration-300 group-hover:scale-105">
            <img
              src="https://ruaadsa.vercel.app/images/logo.png"
              alt="رواد الرقمية"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-extrabold leading-tight text-[#4C107A] sm:text-xl">
              رواد الرقمية
            </span>
            <span className="mt-1 text-[11px] font-medium tracking-wide text-gray-500 sm:text-xs">
              للدعاية والإعلان
            </span>
          </div>
        </a>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          <a
            href="#portfolio"
            className="hidden items-center rounded-xl px-4 py-3 text-sm font-bold text-[#4C107A] transition duration-300 hover:bg-[#F5EEFA] md:inline-flex"
          >
            نماذج من أعمالنا
          </a>

          <a
            href="https://wa.me/966543907572"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-[#4C107A]/20 bg-white px-3 py-3 text-xs font-bold text-[#4C107A] transition duration-300 hover:border-[#4C107A] hover:bg-[#F5EEFA] sm:px-5 sm:text-sm"
          >
            واتساب
          </a>

          <a
            href="#lead-form"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4C107A] px-3 py-3 text-xs font-bold text-white shadow-lg shadow-[#4C107A]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#350B57] hover:shadow-xl hover:shadow-[#4C107A]/20 sm:px-5 sm:text-sm"
          >
            <FaCalendarCheck />
            احجز بـ 399 ر.س
          </a>

        </div>
      </nav>
    </header>
  );
}
