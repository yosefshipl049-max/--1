import {
  FaArrowLeft,
  FaWhatsapp,
} from "react-icons/fa";

const quickLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "أعمالنا", href: "#portfolio" },
  { label: "الباقات والأسعار", href: "#pricing" },
  { label: "مميزاتنا", href: "#features" },
  { label: "تواصل معنا", href: "#lead-form" },
];

const services = [
  {
    label: "تصميم المواقع الإلكترونية",
    href: "/#pricing",
  },
  {
    label: "تصميم المتاجر الإلكترونية",
    href: "/#store-pricing",
  },
  {
    label: "الحلول الرقمية",
    href: "/#features",
  },
];

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-[#21132B] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              data-aos="fade-up"
              data-aos-delay="100"
              href="/"
              className="mb-6 inline-flex items-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2">
                <img
                  src="https://ruaadsa.vercel.app/images/logo.png"
                  alt="رواد الرقمية"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white">
                  رواد الرقمية
                </h2>
                <p className="mt-1 text-xs text-white/50">
                  للدعاية والإعلان
                </p>
              </div>
            </a>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="max-w-sm text-sm leading-8 text-white/60"
            >
              نصنع لك حضورًا رقميًا احترافيًا يساعد مشروعك على النمو
              والوصول إلى عملائك من خلال حلول رقمية مبتكرة.
            </p>

            <a
              data-aos="zoom-in"
              data-aos-delay="300"
              href="https://wa.me/966543907572"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#4C107A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#702BA3]"
            >
              تواصل معنا عبر واتساب
              <FaWhatsapp />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              data-aos="fade-up"
              data-aos-delay="150"
              className="mb-6 text-lg font-bold"
            >
              روابط سريعة
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li
                  key={link.href}
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 80}
                >
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition hover:pr-2 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              data-aos="fade-up"
              data-aos-delay="200"
              className="mb-6 text-lg font-bold"
            >
              خدماتنا
            </h3>

            <ul className="space-y-4">
              {services.map((service, index) => (
                <li
                  key={service.href}
                  data-aos="fade-up"
                  data-aos-delay={250 + index * 100}
                >
                  <a
                    href={service.href}
                    className="text-sm text-white/60 transition hover:pr-2 hover:text-white"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              data-aos="fade-up"
              data-aos-delay="250"
              className="mb-6 text-lg font-bold"
            >
              يسعدنا تواصلك
            </h3>

            <div className="space-y-5">
              <div data-aos="fade-up" data-aos-delay="300">
                <p className="mb-2 text-xs text-white/40">
                  موقعنا
                </p>
                <p className="text-sm text-white/70">
                  المملكة العربية السعودية
                </p>
              </div>

              <div data-aos="fade-up" data-aos-delay="400">
                <p className="mb-2 text-xs text-white/40">
                  واتساب
                </p>
                <a
                  href="https://wa.me/966543907572"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  تواصل معنا مباشرة
                </a>
              </div>

              <div data-aos="fade-up" data-aos-delay="500">
                <p className="mb-2 text-xs text-white/40">
                  البريد الإلكتروني
                </p>
                <a
                  href="#lead-form"
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  تواصل معنا عبر نموذج الموقع
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-center sm:flex-row sm:text-right sm:p-9"
        >
          <div>
            <h3
              data-aos="fade-up"
              data-aos-delay="250"
              className="text-xl font-bold sm:text-2xl"
            >
              جاهز تبدأ مشروعك الرقمي؟
            </h3>
            <p
              data-aos="fade-up"
              data-aos-delay="350"
              className="mt-2 text-sm leading-7 text-white/50"
            >
              خلينا نساعدك تحول فكرتك إلى مشروع احترافي.
            </p>
          </div>

          <a
            data-aos="zoom-in"
            data-aos-delay="400"
            href="#lead-form"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#4C107A] transition hover:bg-[#F5EEFA]"
          >
            ابدأ مشروعك الآن
            <FaArrowLeft />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:px-8 lg:px-12">
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-xs text-white/40"
          >
            © {new Date().getFullYear()} رواد الرقمية. جميع الحقوق محفوظة.
          </p>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xs text-white/40"
          >
            صُنع باهتمام لنجاح أعمالك الرقمية
          </p>
        </div>
      </div>
    </footer>
  );
}