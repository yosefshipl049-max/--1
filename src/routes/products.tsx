
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useShop, type ShopProduct } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

import {
  FaMagnifyingGlass,
  FaSliders,
  FaXmark,
  FaArrowRight,
} from "react-icons/fa6";

type SortOption = "default" | "low" | "high" | "name";

function getCategory(product: ShopProduct) {
  return (product.category || product.type || "Other").trim();
}

function getPrice(price: ShopProduct["price"]) {
  const value = Number(String(price).replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

export default function Products() {
  const { filter } = useParams<{ filter?: string }>();
  const navigate = useNavigate();

  const {
    products,
    productsLoading,
    productsError,
  } = useShop();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedWeight, setSelectedWeight] = useState("");
  const [sort, setSort] = useState<SortOption>("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [mobileFilters, setMobileFilters] = useState(false);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(products.map((product) => getCategory(product))),
      ).sort(),
    [products],
  );

  const weights = useMemo(
    () =>
      Array.from(
        new Set(
          products
            .map((product) => product.weight?.trim())
            .filter((weight): weight is string => Boolean(weight)),
        ),
      ).sort(),
    [products],
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Existing URL filters
    if (filter === "new") {
      result = result.filter((product) =>
        (product.status || "").toLowerCase().includes("new"),
      );
    } else if (filter === "featured") {
      result = result.filter((product) =>
        (product.status || "").toLowerCase().includes("featured"),
      );
    } else if (filter === "best-sellers") {
      result = result.filter((product) => {
        const status = (product.status || "").toLowerCase();
        return status.includes("best seller") || status.includes("bestseller");
      });
    } else if (filter === "on-sale") {
      result = result.filter(
        (product) =>
          (product.status || "").toLowerCase().includes("sale") ||
          Boolean(product.discount),
      );
    }

    // Search
    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter((product) =>
        [
          product.title,
          product.type,
          product.category,
          product.weight,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query)),
      );
    }

    // Category
    if (selectedCategory) {
      result = result.filter(
        (product) => getCategory(product) === selectedCategory,
      );
    }

    // Weight
    if (selectedWeight) {
      result = result.filter(
        (product) => product.weight?.trim() === selectedWeight,
      );
    }

    // Price
    if (minPrice !== "") {
      result = result.filter(
        (product) => getPrice(product.price) >= Number(minPrice),
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (product) => getPrice(product.price) <= Number(maxPrice),
      );
    }

    // Sorting
    if (sort === "low") {
      result.sort((a, b) => getPrice(a.price) - getPrice(b.price));
    } else if (sort === "high") {
      result.sort((a, b) => getPrice(b.price) - getPrice(a.price));
    } else if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [
    products,
    filter,
    search,
    selectedCategory,
    selectedWeight,
    minPrice,
    maxPrice,
    sort,
  ]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setSelectedWeight("");
    setMinPrice("");
    setMaxPrice("");
    setSort("default");
  };

  const hasFilters =
    search !== "" ||
    selectedCategory !== "" ||
    selectedWeight !== "" ||
    minPrice !== "" ||
    maxPrice !== "";

  if (productsLoading) {
    return (
      <div className="py-24 text-center text-second">
        Loading Products...
      </div>
    );
  }

  if (productsError) {
    return (
      <div className="py-24 text-center text-red-500">
        {productsError}
      </div>
    );
  }

  const titles: Record<string, string> = {
    new: "New Products",
    featured: "Featured Products",
    "best-sellers": "Best Sellers",
    "on-sale": "On Sale",
  };

  const title = titles[filter || ""] || "Our Products";

  return (
    <section className="bg-white py-10">
      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10">
        {/* Page Heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
            <span>Home</span>
            <FaArrowRight size={10} />
            <span className="text-green">Shop</span>
          </div>

          <h1 className="text-2xl font-bold text-second sm:text-3xl">
            {title}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Browse our products and find what you need.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside
            className={`${
              mobileFilters ? "block" : "hidden"
            } h-fit rounded-lg border border-gray-200 bg-white p-5 lg:sticky lg:top-5 lg:block`}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-second">
                Filter Products
              </h2>

              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="text-gray-400 hover:text-red-500 lg:hidden"
                aria-label="Close filters"
              >
                <FaXmark size={20} />
              </button>
            </div>

            {/* Categories */}
            <div className="border-b border-gray-100 pb-6">
              <h3 className="mb-4 font-semibold text-second">
                Categories
              </h3>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className={`flex items-center justify-between text-left text-sm transition ${
                    selectedCategory === ""
                      ? "font-semibold text-green"
                      : "text-gray-500 hover:text-green"
                  }`}
                >
                  All Categories
                  <span>{products.length}</span>
                </button>

                {categories.map((category) => {
                  const count = products.filter(
                    (product) => getCategory(product) === category,
                  ).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`flex items-center justify-between gap-2 text-left text-sm transition ${
                        selectedCategory === category
                          ? "font-semibold text-green"
                          : "text-gray-500 hover:text-green"
                      }`}
                    >
                      <span>{category}</span>
                      <span className="text-xs text-gray-400">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weight */}
            <div className="border-b border-gray-100 py-6">
              <h3 className="mb-4 font-semibold text-second">
                Weight
              </h3>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedWeight("")}
                  className={`text-left text-sm transition ${
                    !selectedWeight
                      ? "font-semibold text-green"
                      : "text-gray-500 hover:text-green"
                  }`}
                >
                  All Weights
                </button>

                {weights.map((weight) => (
                  <label
                    key={weight}
                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-500 hover:text-green"
                  >
                    <input
                      type="radio"
                      name="weight"
                      checked={selectedWeight === weight}
                      onChange={() => setSelectedWeight(weight)}
                      className="accent-[#5CAF90]"
                    />
                    {weight}
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="py-6">
              <h3 className="mb-4 font-semibold text-second">
                Price Range
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="min-w-0 rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="min-w-0 rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="w-full rounded-md border border-green py-2.5 text-sm font-semibold text-green transition hover:bg-green hover:text-white"
            >
              Clear Filters
            </button>
          </aside>

          {/* Products Area */}
          <div className="min-w-0">
            {/* Search & Sort */}
            <div className="mb-6 flex flex-col gap-4 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilters((prev) => !prev)}
                  className="flex shrink-0 items-center gap-2 rounded-md border border-gray-200 px-3 py-2.5 text-sm text-second hover:border-green hover:text-green lg:hidden"
                >
                  <FaSliders />
                  Filters
                </button>

                <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
                  <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-md border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-green"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="whitespace-nowrap text-xs text-gray-500 sm:text-sm">
                  {filteredProducts.length} Products
                </p>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="min-w-0 rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-second outline-none focus:border-green"
                >
                  <option value="default">Default Sorting</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Active Filters */}
            {hasFilters && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="text-sm text-gray-500">
                  Active filters:
                </span>

                {selectedCategory && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("")}
                    className="rounded-full bg-[#F3F8F5] px-3 py-1.5 text-xs text-green"
                  >
                    {selectedCategory} ×
                  </button>
                )}

                {selectedWeight && (
                  <button
                    type="button"
                    onClick={() => setSelectedWeight("")}
                    className="rounded-full bg-[#F3F8F5] px-3 py-1.5 text-xs text-green"
                  >
                    {selectedWeight} ×
                  </button>
                )}

                {(minPrice || maxPrice) && (
                  <button
                    type="button"
                    onClick={() => {
                      setMinPrice("");
                      setMaxPrice("");
                    }}
                    className="rounded-full bg-[#F3F8F5] px-3 py-1.5 text-xs text-green"
                  >
                    Price ×
                  </button>
                )}

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="rounded-full bg-[#F3F8F5] px-3 py-1.5 text-xs text-green"
                  >
                    Search: {search} ×
                  </button>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs text-red-500 hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    variant="grid"
                    showStatus
                    onOpenDetails={() =>
                      navigate(`/product/${item.id}`, {
                        state: { product: item },
                      })
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-gray-100 py-20 text-center">
                <FaMagnifyingGlass className="mx-auto mb-4 text-3xl text-gray-300" />

                <h3 className="mb-2 text-xl font-bold text-second">
                  No Products Found
                </h3>

                <p className="mb-5 text-sm text-gray-500">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-md bg-green px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
