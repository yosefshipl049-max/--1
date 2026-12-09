
import { useState } from "react";

import PortfolioHeader from "./PortfolioHeader";
import PortfolioGrid, {
  type PortfolioProject,
} from "./PortfolioGrid";
import PortfolioCTA from "./PortfolioCTA";

const projects: PortfolioProject[] = [
  {
    id: 1,
    name: "مياه المدينة المنورة",
    url: "https://almadenahwater.com",
    previewTitle: "معاينة موقع مياه المدينة المنورة",
    city: "المدينة المنورة",
    type: "مصانع وأغذية",
    category: "مصانع ومياه",
    description:
      "الموقع الرسمي لمصنع مياه المدينة المنورة، استعراض المنتجات وخدمات التوصيل.",
  },
  {
    id: 2,
    name: "مصنع مياه أحد",
    url: "https://ohodwater.com",
    previewTitle: "معاينة موقع مصنع مياه أحد",
    city: "المدينة المنورة",
    type: "مصانع وأغذية",
    category: "مصانع ومياه",
    description:
      "بوابة رقمية متكاملة لمنتجات مياه أحد، عروض الشراء وقنوات التوزيع.",
  },
  {
    id: 3,
    name: "مجمع عيادات الفارابي الطبي",
    url: "https://farabiclinics.com",
    previewTitle: "معاينة موقع مجمع عيادات الفارابي الطبي",
    type: "طبي",
    category: "عيادات ومحاماة",
    description:
      "موقع طبي تعريفي متكامل لحجز المواعيد واستعراض الأقسام والأطباء.",
  },
  {
    id: 4,
    name: "شركة الطيار للمحاماة",
    url: "https://al-tayyarlaw.com",
    previewTitle: "معاينة موقع شركة الطيار للمحاماة",
    type: "محاماة",
    category: "عيادات ومحاماة",
    description:
      "موقع قانوني فاخر لاستعراض الخدمات القضائية والاستشارات القانونية المتخصصة.",
  },
  {
    id: 5,
    name: "مكتب المحامي علي الداحم",
    url: "https://lawyeralidahim.com",
    previewTitle: "معاينة موقع مكتب المحامي علي الداحم",
    type: "محاماة",
    category: "عيادات ومحاماة",
    description:
      "منصة تعريفية قانونية رصينة لحجز الاستشارات والتواصل المباشر مع المستشارين.",
  },
  {
    id: 6,
    name: "متجر دار زيد",
    url: "https://darzaid-sa.com",
    previewTitle: "معاينة موقع متجر دار زيد",
    type: "متجر متكامل",
    category: "متاجر إلكترونية",
    description:
      "متجر تجارة إلكترونية متكامل لعرض وبيع المنتجات مع بوابات دفع سريعة.",
  },
  {
    id: 7,
    name: "متجر تي شيرتاتي",
    url: "https://teeshirtate.com",
    previewTitle: "معاينة موقع متجر تي شيرتاتي",
    type: "متجر أزياء",
    category: "متاجر إلكترونية",
    description:
      "منصة بيع أزياء وتصاميم عصرية متوافقة مع بوابات الدفع والشحن في السعودية.",
  },
  {
    id: 8,
    name: "متجر أدراج شوب",
    url: "https://adrajshop.com",
    previewTitle: "معاينة موقع متجر أدراج شوب",
    type: "متجر تجزئة",
    category: "متاجر إلكترونية",
    description:
      "متجر إلكتروني حديث للمنتجات والهدايا بتجربة تسوق سلسة من الجوال.",
  },
  {
    id: 9,
    name: "متجر أمثله",
    url: "https://amthle.com",
    previewTitle: "معاينة موقع متجر أمثله",
    type: "متجر إلكتروني",
    category: "متاجر إلكترونية",
    description:
      "منصة تجارة إلكترونية حديثة لعرض المنتجات مع إدارة المخزون والدفع الإلكتروني.",
  },
  {
    id: 10,
    name: "شركة فن الأسقف للديكور",
    url: "https://ceilingsart.sa",
    previewTitle: "معاينة موقع شركة فن الأسقف للديكور",
    type: "ديكور وتشطيب",
    category: "شركات ومقاولات",
    description:
      "معرض أعمال رقمي للأسقف والديكورات المعمارية وحلول التصميم الداخلي.",
  },
  {
    id: 11,
    name: "شركة الخطوط الآمنة",
    url: "https://safelinescc.sa",
    previewTitle: "معاينة موقع شركة الخطوط الآمنة",
    type: "مقاولات عامة",
    category: "شركات ومقاولات",
    description:
      "موقع مؤسسي لحلول الأمن والسلامة والمقاولات المتخصصة بالمملكة.",
  },
  {
    id: 12,
    name: "شركة دجر للمقاولات",
    url: "https://dgrcon.com",
    previewTitle: "معاينة موقع شركة دجر للمقاولات",
    type: "مقاولات",
    category: "شركات ومقاولات",
    description:
      "بوابة رقمية لاستعراض المشاريع الإنشائية والمقاولات العامة والتعريف بالمشاريع.",
  },
  {
    id: 13,
    name: "شركة لاند ماركس",
    url: "https://landmarksco.com",
    previewTitle: "معاينة موقع شركة لاند ماركس",
    type: "هندسة وتطوير",
    category: "شركات ومقاولات",
    description:
      "موقع مؤسسي هندسي واستشاري لتطوير وإدارة المشاريع بالمملكة.",
  },
  {
    id: 14,
    name: "شركة خطوط الإنجاز",
    url: "https://khototalengaz.com",
    previewTitle: "معاينة موقع شركة خطوط الإنجاز",
    type: "مقاولات",
    category: "شركات ومقاولات",
    description:
      "موقع تعريفي لخدمات المقاولات العامة والتوريدات والتنفيذ السريع.",
  },
  {
    id: 15,
    name: "لمسة إعمار للديكور",
    url: "https://lamsetemart.com",
    previewTitle: "معاينة موقع لمسة إعمار للديكور",
    type: "ديكور وتصميم",
    category: "شركات ومقاولات",
    description:
      "موقع تعريفي لأعمال الديكور والتصميم والتشطيبات الفاخرة للفلل والمشاريع.",
  },
  {
    id: 16,
    name: "سيرفيكس السعودية",
    url: "https://servixsaudi.com",
    previewTitle: "معاينة موقع سيرفيكس السعودية",
    type: "تشغيل وصيانة",
    category: "شركات ومقاولات",
    description:
      "موقع خدمات الصيانة والتشغيل وإدارة المرافق للمنشآت والمؤسسات.",
  },
  {
    id: 17,
    name: "نيلوفر تالنت",
    url: "https://nilofartalent.com",
    previewTitle: "معاينة موقع نيلوفر تالنت",
    type: "فعاليات",
    category: "شركات ومقاولات",
    description:
      "موقع استعراضي لإدارة وتنظيم الفعاليات والمواهب في السعودية.",
  },
  {
    id: 18,
    name: "شركة وسوس للتجارة",
    url: "https://wiswistrading.com",
    previewTitle: "معاينة موقع شركة وسوس للتجارة",
    type: "تجارة وتوريد",
    category: "شركات ومقاولات",
    description:
      "موقع لشركة التوريدات والتجارة العامة وعرض كتالوج المنتجات.",
  },
  {
    id: 19,
    name: "منصة مبدع للحلول",
    url: "https://mibda.com",
    previewTitle: "معاينة موقع منصة مبدع للحلول",
    type: "استشارات",
    category: "شركات ومقاولات",
    description:
      "منصة استشارات وابتكار وتطوير أعمال للشركات والناشئة.",
  },
  {
    id: 20,
    name: "مؤسسة المحترف",
    url: "https://almohtaref-sa.com",
    previewTitle: "معاينة موقع مؤسسة المحترف",
    type: "خدمات فنية",
    category: "شركات ومقاولات",
    description:
      "موقع خدمي متكامل لطلب خدمات الصيانة السريعة والتواصل المباشر.",
  },
  {
    id: 21,
    name: "صالح الأزهري للاستشارات",
    url: "https://salehalazhari.com",
    previewTitle: "معاينة موقع صالح الأزهري للاستشارات",
    type: "بروفايل مهني",
    category: "شركات ومقاولات",
    description:
      "موقع بروفايل مهني واستشاري للأعمال والاستشارات.",
  },
  {
    id: 22,
    name: "شركة الفيروز",
    url: "https://alferoz-cleaning.vercel.app",
    previewTitle: "معاينة موقع شركة الفيروز",
    type: "خدمات تنظيف",
    category: "شركات ومقاولات",
    description:
      "موقع خدمات التنظيف ونظافة المنشآت وحجز الخدمات إلكترونياً.",
  },
  {
    id: 23,
    name: "إي فالكون للحلول التقنية",
    url: "https://efalcon.vercel.app",
    previewTitle: "معاينة موقع إي فالكون للحلول التقنية",
    type: "تقنية وبرمجة",
    category: "شركات ومقاولات",
    description:
      "موقع تقني حديث لعرض الحلول البرمجية والخدمات الرقمية.",
  },
  {
    id: 24,
    name: "منصة ريوا",
    url: "https://rewa-phi.vercel.app",
    previewTitle: "معاينة موقع منصة ريوا",
    type: "صفحة هبوط",
    category: "شركات ومقاولات",
    description:
      "صفحة هبوط حديثة وسريعة للمنتجات والخدمات.",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState("جميع الأعمال");

  const [visibleCount, setVisibleCount] = useState(8);

  const filteredProjects =
    activeCategory === "جميع الأعمال"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(8);
  };

  const handleShowMore = () => {
    setVisibleCount((previous) =>
      Math.min(previous + 8, filteredProjects.length)
    );
  };

  return (
    <section
      id="portfolio"
      dir="rtl"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div data-aos="fade-up" data-aos-delay="100">
          <PortfolioHeader
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <PortfolioGrid
            projects={filteredProjects.slice(0, visibleCount)}
            visibleCount={visibleCount}
            onShowMore={handleShowMore}
            hasMore={filteredProjects.length > visibleCount}
          />
        </div>

        <div data-aos="zoom-in" data-aos-delay="300">
          <PortfolioCTA />
        </div>
      </div>
    </section>
  );
}
