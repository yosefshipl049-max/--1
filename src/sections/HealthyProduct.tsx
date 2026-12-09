
import { useState } from "react";

import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

const filters = [
  "ALL",
  "SNACK & SPICES",
  "FRUITS",
  "VEGETABLES",
] as const;

type FilterType = (typeof filters)[number];

const getProductRating = (productId: number): number => {
  const ratings = [3, 4, 5, 1, 2];
  return ratings[Math.abs(productId - 1) % ratings.length];
};

export default function HealthyProduct() {
  const {
    products,
    productsLoading,
    productsError,
  } = useShop();

  const [activeFilter, setActiveFilter] =
    useState<FilterType>("ALL");

  const sectionProducts = products.slice(0, 10);

  const filteredProducts =
    activeFilter === "ALL"
      ? sectionProducts
      : sectionProducts.filter(
          (item) =>
            (item.category || "").toUpperCase().trim() === activeFilter,
        );

  return (
    <section
      className={`w-full py-7 sm:py-9 lg:py-12 ${responsivePadding}`}
    >
      {/* Heading and Filters */}
      <div className="mb-6 flex w-full flex-col items-start justify-between gap-5 sm:mb-8 min-[769px]:flex-row min-[769px]:items-center">
        {/* Description */}
        <div className="w-full min-w-0 text-left min-[769px]:w-auto">
          <h2 className="text-2xl font-bold text-second min-[375px]:text-3xl sm:text-4xl">
            Healthy <span className="text-green">Products</span>
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-gray-500 min-[375px]:text-sm sm:text-base">
            Explore our healthy products and find your favorites.
          </p>
        </div>

        {/* Filters */}
        <div className="flex w-full flex-wrap items-center justify-start gap-2 min-[769px]:w-auto min-[769px]:justify-end">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-lg px-3 py-2 text-[10px] font-semibold transition duration-300 min-[375px]:px-4 min-[375px]:text-xs sm:text-sm ${
                activeFilter === filter
                  ? "bg-green text-white"
                  : "bg-gray-100 text-second hover:bg-green hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Products */}
      {productsLoading ? (
        <p className="py-10 text-center text-second">
          Loading Products...
        </p>
      ) : productsError ? (
        <p className="py-10 text-center text-red-500">
          {productsError}
        </p>
      ) : filteredProducts.length === 0 ? (
        <p className="py-10 text-center text-second">
          No Products Found
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 min-[768px]:grid-cols-3 min-[1100px]:grid-cols-4 min-[1400px]:grid-cols-5 min-[1400px]:gap-5">
          {filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              variant="grid"
              rating={getProductRating(item.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
