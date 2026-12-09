
import { FaBriefcase } from "react-icons/fa";

type PortfolioHeaderProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

const categories = [
  { label: "جميع الأعمال", count: 24 },
  { label: "شركات ومقاولات", count: 15 },
  { label: "متاجر إلكترونية", count: 4 },
  { label: "عيادات ومحاماة", count: 3 },
  { label: "مصانع ومياه", count: 2 },
];

export default function PortfolioHeader({
  activeCategory,
  onCategoryChange,
}: PortfolioHeaderProps) {
  return (
    <div className="mb-14">
      {/* Heading */}
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <span
          data-aos="fade-up"
          data-aos-delay="100"
          className="inline-flex items-center gap-2 rounded-full bg-[#F5EEFA] px-5 py-2.5 text-sm font-bold text-[#4C107A]"
        >
          <FaBriefcase />
          أعمال حقيقية منفذة لعملائنا في السعودية
        </span>

        <h2
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-6 text-3xl font-black leading-relaxed text-[#21132B] sm:text-4xl lg:text-5xl"
        >
          نماذج حية من
          <span className="block text-[#4C107A]">
            أعمالنا المنفذة
          </span>
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="300"
          className="mx-auto mt-5 max-w-2xl text-base leading-9 text-gray-500 md:text-lg"
        >
          شاهد صور ومواقع حقيقية صممناها وبرمجناها لعملائنا،
          متوافقة 100% مع الهواتف ومحركات البحث.
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((category, index) => {
          const isActive = activeCategory === category.label;

          return (
            <button
              key={category.label}
              data-aos="zoom-in"
              data-aos-delay={100 + index * 100}
              type="button"
              onClick={() => onCategoryChange(category.label)}
              aria-pressed={isActive}
              className={`flex items-center gap-3 rounded-xl border px-5 py-3 text-sm font-bold transition-all duration-300 ${
                isActive
                  ? "border-[#4C107A] bg-[#4C107A] text-white shadow-lg shadow-[#4C107A]/20"
                  : "border-[#4C107A]/10 bg-white text-[#21132B] hover:border-[#4C107A] hover:bg-[#F5EEFA]"
              }`}
            >
              {category.label}

              <span
                className={`rounded-lg px-2 py-1 text-xs ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#F5EEFA] text-[#4C107A]"
                }`}
              >
                {category.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
