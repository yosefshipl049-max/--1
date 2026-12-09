
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export type PortfolioProject = {
  id: number;
  name: string;
  url: string;
  previewTitle: string;
  city?: string;
  type: string;
  category: string;
  description: string;
};

type PortfolioGridProps = {
  projects: PortfolioProject[];
  visibleCount: number;
  onShowMore: () => void;
  hasMore: boolean;
};

export default function PortfolioGrid({
  projects,
  visibleCount,
  onShowMore,
  hasMore,
}: PortfolioGridProps) {
  const visibleProjects = projects.slice(0, visibleCount);

  return (
    <div>
      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <article
            key={project.id}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 120}
            className="group overflow-hidden rounded-3xl border border-[#4C107A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#4C107A]/10"
          >
            {/* Website Preview Header */}
            <div className="relative flex h-[210px] flex-col overflow-hidden bg-[#21132B] p-5">
              <div
                data-aos="zoom-in"
                data-aos-delay="100"
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />

                <div
                  className="mr-3 flex-1 truncate rounded-md bg-white/10 px-3 py-1.5 text-left text-[10px] text-white/70"
                  dir="ltr"
                >
                  {project.url.replace("https://", "")}
                </div>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <p
                  data-aos="fade-up"
                  data-aos-delay="150"
                  className="text-xs font-medium text-white/60"
                >
                  معاينة الموقع الحقيقي
                </p>

                <h3
                  data-aos="fade-up"
                  data-aos-delay="200"
                  className="mt-3 text-xl font-black text-white"
                >
                  {project.name}
                </h3>

                <a
                  data-aos="zoom-in"
                  data-aos-delay="250"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={project.previewTitle}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  معاينة الموقع المباشر
                  <FaExternalLinkAlt />
                </a>
              </div>

              <span className="absolute bottom-0 right-0 h-1 w-full origin-right scale-x-0 bg-[#82B440] transition-transform duration-500 group-hover:scale-x-100" />
            </div>

            {/* Project Details */}
            <div className="p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span
                  data-aos="zoom-in"
                  data-aos-delay="100"
                  className="rounded-lg bg-[#F5EEFA] px-3 py-2 text-xs font-bold text-[#4C107A]"
                >
                  {project.type}
                </span>

                {project.city && (
                  <span
                    data-aos="fade-up"
                    data-aos-delay="150"
                    className="flex items-center gap-1.5 text-xs text-gray-500"
                  >
                    <FaMapMarkerAlt className="text-[#82B440]" />
                    {project.city}
                  </span>
                )}
              </div>

              <h3
                data-aos="fade-up"
                data-aos-delay="200"
                className="text-xl font-black text-[#21132B] transition-colors group-hover:text-[#4C107A]"
              >
                {project.name}
              </h3>

              <p
                data-aos="fade-up"
                data-aos-delay="250"
                className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500"
              >
                {project.description}
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#4C107A]/15 px-4 py-3 text-sm font-bold text-[#4C107A] transition hover:border-[#4C107A] hover:bg-[#F5EEFA]"
                >
                  معاينة الموقع المباشر
                  <FaExternalLinkAlt />
                </a>

                <a
                  data-aos="zoom-in"
                  data-aos-delay="350"
                  href="#lead-form"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#4C107A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#350B57]"
                >
                  أريد موقعاً مشابهاً
                  <FaArrowLeft />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Show More */}
      {hasMore && (
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="mt-12 text-center"
        >
          <button
            type="button"
            onClick={onShowMore}
            className="inline-flex items-center gap-3 rounded-xl border-2 border-[#4C107A] px-8 py-4 text-sm font-black text-[#4C107A] transition hover:bg-[#4C107A] hover:text-white"
          >
            عرض المزيد من الأعمال
            <FaArrowLeft />
          </button>
        </div>
      )}
    </div>
  );
}
