
import { useEffect, useState } from "react";

import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

export default function Deal() {
  const {
    products,
    productsLoading,
    productsError,
  } = useShop();

  // Countdown deadline
  const [deadline] = useState(() => {
    const savedDeadline = localStorage.getItem("deal-end-time");

    if (savedDeadline) {
      return Number(savedDeadline);
    }

    const newDeadline =
      Date.now() + 25 * 24 * 60 * 60 * 1000;

    localStorage.setItem("deal-end-time", String(newDeadline));

    return newDeadline;
  });

  const [timeLeft, setTimeLeft] = useState(() =>
    Math.max(0, Math.floor((deadline - Date.now()) / 1000)),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((deadline - Date.now()) / 1000),
      );

      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  const days = Math.floor(timeLeft / (24 * 60 * 60));

  const hours = Math.floor(
    (timeLeft % (24 * 60 * 60)) / (60 * 60),
  );

  const minutes = Math.floor((timeLeft % (60 * 60)) / 60);

  const seconds = timeLeft % 60;

  // عرض أول خمسة منتجات فقط
  const sectionProducts = products.slice(0, 5);

  return (
    <section
      className={`w-full py-7 sm:py-9 lg:py-12 ${responsivePadding}`}
    >
      {/* Heading and Countdown */}
      <div className="mb-6 flex w-full flex-col items-center justify-center gap-4 text-center sm:mb-8 min-[769px]:flex-row min-[769px]:items-center min-[769px]:justify-between min-[769px]:text-right">
        {/* Description - Left */}
        <div className="w-full min-[769px]:w-auto">
          <h2 className="text-2xl font-bold text-second min-[375px]:text-3xl sm:text-4xl">
            Day Of The <span className="text-green">Deal</span>
          </h2>

          <p className="mt-2 text-xs text-gray-500 min-[375px]:text-sm sm:text-base">
            Don't wait. The time will never be just right.
          </p>
        </div>

        {/* Countdown - Right */}
        <div className="flex w-full justify-center min-[769px]:w-auto min-[769px]:justify-start">
          <div className="flex w-fit max-w-full items-center gap-2 rounded-lg bg-green/10 px-3 py-2 font-semibold text-green sm:gap-3 sm:px-5 sm:py-3">
            <div className="flex min-w-8 flex-col items-center">
              <span className="text-base tabular-nums sm:text-xl">
                {days}
              </span>
              <span className="text-[9px] sm:text-xs">Days</span>
            </div>

            <span>:</span>

            <div className="flex min-w-8 flex-col items-center">
              <span className="text-base tabular-nums sm:text-xl">
                {String(hours).padStart(2, "0")}
              </span>
              <span className="text-[9px] sm:text-xs">Hours</span>
            </div>

            <span>:</span>

            <div className="flex min-w-8 flex-col items-center">
              <span className="text-base tabular-nums sm:text-xl">
                {String(minutes).padStart(2, "0")}
              </span>
              <span className="text-[9px] sm:text-xs">Minutes</span>
            </div>

            <span>:</span>

            <div className="flex min-w-8 flex-col items-center">
              <span className="text-base tabular-nums sm:text-xl">
                {String(seconds).padStart(2, "0")}
              </span>
              <span className="text-[9px] sm:text-xs">Seconds</span>
            </div>
          </div>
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
      ) : sectionProducts.length === 0 ? (
        <p className="py-10 text-center text-second">
          No Products Found
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 min-[501px]:grid-cols-2 min-[768px]:grid-cols-3 min-[1200px]:grid-cols-4 min-[1400px]:grid-cols-5 min-[1400px]:gap-5">
          {sectionProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              variant="deal"
              rating={
                [3, 4, 5, 1, 2][
                  Math.abs(item.id - 1) % 5
                ]
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
