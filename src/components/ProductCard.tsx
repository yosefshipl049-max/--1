import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaCartShopping,
  FaRepeat,
  FaHeart,
  FaEye,
  FaStar,
  FaXmark,
} from "react-icons/fa6";

import { useShop, type ShopProduct } from "../context/ShopContext";

type ProductCardProps = {
  product: ShopProduct;
  variant?: "grid" | "deal" | "compact";
  imageOverride?: string;
  rating?: number;
  onOpenDetails?: () => void;
  showStatus?: boolean;
};

const getDefaultRating = (id: number) => {
  const ratings = [3, 4, 5, 1, 2];
  return ratings[id % ratings.length];
};

export default function ProductCard({
  product,
  variant = "grid",
  imageOverride,
  rating,
  onOpenDetails,
  showStatus = true,
}: ProductCardProps) {
  const navigate = useNavigate();

  const {
    addToCart,
    toggleWishlist,
    toggleCompare,
    wishlistItems,
    compareItems,
  } = useShop();

  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(
    imageOverride || product.image,
  );

  const images = Array.from(
    new Set(
      [imageOverride, product.image, product.hoverImage].filter(
        (image): image is string => Boolean(image),
      ),
    ),
  );

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const isCompared = compareItems.some((item) => item.id === product.id);

  const productRating = rating ?? getDefaultRating(product.id);
  const isCompact = variant === "compact";

  useEffect(() => {
    setActiveImage(imageOverride || product.image);
  }, [imageOverride, product.image]);

  const handleOpenDetails = () => {
    if (onOpenDetails) {
      onOpenDetails();
      return;
    }

    navigate(`/product/${product.id}`, {
      state: { product },
    });
  };

  const openQuickView = () => {
    setActiveImage(imageOverride || product.image);
    setQuickViewOpen(true);
  };

  return (
    <>
      <article
        data-aos="fade-up"
        data-aos-duration="800"
        onClick={(event) => {
          const target = event.target as HTMLElement;

          if (target.closest("button, a")) return;

          handleOpenDetails();
        }}
        className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:border-[#5CAF90]/40 hover:shadow-lg ${
          isCompact ? "flex h-full flex-row" : "flex h-full flex-col"
        }`}
      >
        {/* Product Image */}
        <div
          className={`relative shrink-0 overflow-hidden bg-[#F8F8FB] ${
            isCompact
              ? "w-[34%] min-w-[105px]"
              : variant === "deal"
                ? "h-40 sm:h-48"
                : "h-44 sm:h-52"
          }`}
        >
          <button
            type="button"
            onClick={handleOpenDetails}
            aria-label={`View ${product.title}`}
            className="h-full w-full cursor-pointer"
          >
            <img
              src={imageOverride || product.image}
              alt={product.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            {product.hoverImage && (
              <img
                src={product.hoverImage}
                alt={`${product.title} alternate view`}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
              />
            )}
          </button>

          {showStatus && product.status && (
            <span className="absolute left-2 top-2 z-10 rounded bg-[#5CAF90] px-2 py-1 text-[10px] font-semibold text-white sm:text-xs">
              {product.status}
            </span>
          )}

          {/* Always Visible Action Bar */}
          <div
            className={`absolute bottom-0 left-0 z-20 flex w-full items-center justify-center gap-1 bg-white/95 px-1 py-2 shadow-sm sm:gap-2 ${
              isCompact ? "flex-wrap" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => addToCart(product)}
              title="Add to cart"
              aria-label="Add to cart"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#4B5966] transition hover:bg-[#5CAF90] hover:text-white"
            >
              <FaCartShopping size={14} />
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product)}
              title="Compare"
              aria-label="Compare product"
              className={`flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#5CAF90] hover:text-white ${
                isCompared ? "bg-[#5CAF90] text-white" : "text-[#4B5966]"
              }`}
            >
              <FaRepeat size={14} />
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              title="Wishlist"
              aria-label="Add to wishlist"
              className={`flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#FF7070] hover:text-white ${
                isWishlisted ? "bg-[#FF7070] text-white" : "text-[#4B5966]"
              }`}
            >
              <FaHeart size={14} />
            </button>

            <button
              type="button"
              onClick={openQuickView}
              title="Quick view"
              aria-label="Quick view"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#4B5966] transition hover:bg-[#5CAF90] hover:text-white"
            >
              <FaEye size={15} />
            </button>
          </div>
        </div>

        {/* Product Information */}
        <div
          className={`flex min-w-0 flex-1 flex-col ${
            isCompact ? "justify-center p-2 sm:p-3" : "p-3 sm:p-4"
          }`}
        >
          <span className="mb-1 text-[10px] font-medium uppercase tracking-wide text-[#5CAF90] sm:text-xs">
            {product.type}
          </span>

          <button
            type="button"
            onClick={handleOpenDetails}
            className={`line-clamp-2 cursor-pointer text-left font-semibold text-[#4B5966] transition hover:text-[#5CAF90] ${
              isCompact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
            }`}
          >
            {product.title}
          </button>

          <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
            {product.weight}
          </p>

          <div className="mt-2 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <FaStar
                key={index}
                size={11}
                className={
                  index < productRating ? "text-[#F5B50A]" : "text-gray-200"
                }
              />
            ))}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-[#5CAF90] sm:text-base">
              {product.price}
            </span>

            {product.oldPrice && product.oldPrice !== product.price && (
              <span className="text-xs text-gray-400 line-through">
                {product.oldPrice}
              </span>
            )}
          </div>

          {product.discount && (
            <span className="mt-1 text-xs font-semibold text-[#FF7070]">
              {product.discount}
            </span>
          )}
        </div>
      </article>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-5"
          onClick={() => setQuickViewOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.title}`}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white p-4 shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={() => setQuickViewOpen(false)}
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-[#FF7070] hover:text-white"
            >
              <FaXmark size={17} />
            </button>

            <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-2">
              {/* Images */}
              <div className="min-w-0">
                <div className="flex h-64 items-center justify-center overflow-hidden rounded-lg bg-[#F8F8FB] sm:h-80">
                  <img
                    src={activeImage}
                    alt={product.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-3">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(image)}
                      aria-label={`Show product image ${index + 1}`}
                      className={`h-16 w-16 overflow-hidden rounded-md border-2 bg-[#F8F8FB] transition sm:h-20 sm:w-20 ${
                        activeImage === image
                          ? "border-[#5CAF90]"
                          : "border-gray-200 hover:border-[#5CAF90]"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center">
                <span className="text-sm font-semibold uppercase text-[#5CAF90]">
                  {product.type}
                </span>

                <h2 className="mt-2 text-xl font-bold text-[#4B5966] sm:text-2xl">
                  {product.title}
                </h2>

                <p className="mt-2 text-sm text-gray-500">{product.weight}</p>

                <div className="mt-4 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <FaStar
                      key={index}
                      size={14}
                      className={
                        index < productRating
                          ? "text-[#F5B50A]"
                          : "text-gray-200"
                      }
                    />
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-2xl font-bold text-[#5CAF90]">
                    {product.price}
                  </span>

                  {product.oldPrice && product.oldPrice !== product.price && (
                    <span className="text-sm text-gray-400 line-through">
                      {product.oldPrice}
                    </span>
                  )}
                </div>

                {product.discount && (
                  <p className="mt-2 text-sm font-semibold text-[#FF7070]">
                    {product.discount}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#5CAF90] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#4a9b7e]"
                  >
                    <FaCartShopping />
                    Add To Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                    className={`flex h-12 w-12 items-center justify-center rounded-md transition ${
                      isWishlisted
                        ? "bg-[#FF7070] text-white"
                        : "bg-gray-100 text-[#4B5966] hover:bg-[#FF7070] hover:text-white"
                    }`}
                  >
                    <FaHeart />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleCompare(product)}
                    aria-label="Toggle compare"
                    className={`flex h-12 w-12 items-center justify-center rounded-md transition ${
                      isCompared
                        ? "bg-[#5CAF90] text-white"
                        : "bg-gray-100 text-[#4B5966] hover:bg-[#5CAF90] hover:text-white"
                    }`}
                  >
                    <FaRepeat />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
