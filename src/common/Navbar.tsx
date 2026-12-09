
import { useState } from "react";

const navLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "أعمالنا", href: "#portfolio" },
  { label: "الباقات", href: "#packages" },
  { label: "من نحن", href: "#about" },
  { label: "تواصل معنا", href: "#contact" },
];

const services = [
  { label: "تصميم المواقع الإلكترونية", href: "#web-design" },
  { label: "تصميم المتاجر الإلكترونية", href: "#stores" },
  { label: "الحلول الرقمية", href: "#digital-solutions" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 w-full border-b border-[#4C107A]/10 bg-white"
    >
      <nav className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">

        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-3">
          <img
            src="https://ruaadsa.vercel.app/images/logo.png"
            alt="رواد الرقمية"
            className="h-12 w-12 object-contain"
          />

          <div>
            <h1 className="text-xl font-extrabold text-[#4C107A]">
              رواد الرقمية
            </h1>
            <p className="mt-1 text-[11px] font-medium text-gray-500">
              للدعاية والإعلان
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">

          <a
            href="/"
            className="text-sm font-bold text-[#4C107A]"
          >
            الرئيسية
          </a>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-[#4C107A]"
            >
              خدماتنا
              <span className={`text-xs transition ${servicesOpen ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>

            {servicesOpen && (
              <div className="absolute right-0 top-full mt-5 w-64 rounded-2xl border border-[#4C107A]/10 bg-white p-2 shadow-xl shadow-[#4C107A]/10">
                {services.map((service) => (
                  <a
                    key={service.href}
                    href={service.href}
                    onClick={() => setServicesOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#F5EEFA] hover:text-[#4C107A]"
                  >
                    {service.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition hover:text-[#4C107A]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#lead-form"
          className="hidden items-center justify-center rounded-xl bg-[#4C107A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#4C107A]/15 transition hover:-translate-y-0.5 hover:bg-[#350B57] lg:inline-flex"
        >
          ابدأ مشروعك
          <span className="mr-2">←</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#4C107A]/15 text-[#4C107A] transition hover:bg-[#F5EEFA] lg:hidden"
        >
          <span className="text-2xl">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#4C107A]/10 bg-white px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1">

            <a
              href="/"
              onClick={closeMenu}
              className="rounded-xl bg-[#F5EEFA] px-4 py-3.5 text-sm font-bold text-[#4C107A]"
            >
              الرئيسية
            </a>

            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center justify-between rounded-xl px-4 py-3.5 text-right text-sm font-semibold text-gray-700 hover:bg-[#F5EEFA]"
            >
              خدماتنا
              <span>{servicesOpen ? "−" : "+"}</span>
            </button>

            {servicesOpen && (
              <div className="mr-4 flex flex-col border-r-2 border-[#4C107A]/20 pr-3">
                {services.map((service) => (
                  <a
                    key={service.href}
                    href={service.href}
                    onClick={closeMenu}
                    className="rounded-lg px-4 py-3 text-sm text-gray-600 transition hover:text-[#4C107A]"
                  >
                    {service.label}
                  </a>
                ))}
              </div>
            )}

            {navLinks.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-[#F5EEFA] hover:text-[#4C107A]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#lead-form"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center rounded-xl bg-[#4C107A] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#350B57]"
            >
              ابدأ مشروعك الآن ←
            </a>

          </div>
        </div>
      )}
    </header>
  );
}
