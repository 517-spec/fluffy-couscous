import { useState } from "react";

import Product1 from "/images/image-product-1.jpg";
import Product2 from "/images/image-product-2.jpg";
import Product3 from "/images/image-product-3.jpg";
import Product4 from "/images/image-product-4.jpg";

import Product1thumbnail from "/images/image-product-1-thumbnail.jpg";
import Product2thumbnail from "/images/image-product-2-thumbnail.jpg";
import Product3thumbnail from "/images/image-product-3-thumbnail.jpg";
import Product4thumbnail from "/images/image-product-4-thumbnail.jpg";

export const ImageGallery = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const productImages = [Product1, Product2, Product3, Product4];
  const productThumbnails = [
    Product1thumbnail,
    Product2thumbnail,
    Product3thumbnail,
    Product4thumbnail,
  ];

  const openLightbox = (i) => {
    setCurrentImageIndex(i);
    setIsLightboxOpen(true);
  };

  const prevImage = () =>
    setCurrentImageIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);

  return (
    <div className="">
      {/* LightBox Overlay -Only visible on desktop */}
      {isLightboxOpen && (
        <div className="fixed inset-0 backdrop-brightness-25 hidden md:flex flex-col items-center justify-center z-50">
          {/* Close Button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-0 right-0 md:top-14 md:right-115 cursor-pointer  text-white text-3xl font-bold hover:text-orange-500 transition-colors"
          >
            <svg width="18" height="20" xmlns="http://www.w3.org/2000/svg">
              <path
                d="m11.596.782 2.122 2.122L9.12 7.499l4.597 4.597-2.122 2.122L7 9.62l-4.595 4.597-2.122-2.122L4.878 7.5.282 2.904 2.404.782l4.595 4.596L11.596.782Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
          </button>

          {/* Main Image with navigation */}
          <div className="relative flex items-center justify-center">
            <button
              onClick={prevImage}
              className=" absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-black hover:text-orange-500 transition-colors cursor-pointer"
            >
              <svg width="13" height="18" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M11 1 3 9l8 8"
                  stroke="currentColor"
                  stroke-width="3"
                  fill="none"
                  fillRule="evenodd"
                />
              </svg>
            </button>

            <img
              src={productImages[currentImageIndex]}
              alt="Product"
              className="rounded-xl w-[430px] h-[400px] object-cover cursor-pointer"
              onClick={() => openLightbox(0)}
            />

            <button
              onClick={nextImage}
              className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-black hover:text-orange-500 transition-colors cursor-pointer "
            >
              <svg width="13" height="18" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="m2 1 8 8-8 8"
                  stroke="currentColor"
                  stroke-width="3"
                  fill="none"
                  fillRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex space-x-4 mt-6">
            {productThumbnails.map((thumb, i) => (
              <img
                key={i}
                src={thumb}
                alt={`Thumbnail ${i + 1}`}
                onClick={() => setCurrentImageIndex(i)}
                className={`w-18 h-18 rounded-xl border-2 cursor-pointer hover:opacity-60  ${
                  i === currentImageIndex
                    ? "border-orange-500 opacity-100"
                    : "border-transparent opacity-80"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Navigation buttons - visible only on mobile */}
      <div className="relative">
        <button
          onClick={prevImage}
          className="md:hidden absolute left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:text-orange-500 transition-colors cursor-pointer z-10"
        >
          <svg width="12" height="18" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M11 1 3 9l8 8"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              fillRule="evenodd"
            />
          </svg>
        </button>
        <img
          src={productImages[currentImageIndex]}
          alt="Product"
          className="w-full h-[280px] aspect-square md:aspect-auto md:object-cover md:h-full rounded-none md:rounded-xl mx-auto md:cursor-pointer"
          onClick={() => openLightbox(0)}
        />
        <button
          onClick={nextImage}
          className="md:hidden absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:text-orange-500 transition-colors cursor-pointer z-10"
        >
          <svg width="13" height="18" xmlns="http://www.w3.org/2000/svg">
            <path
              d="m2 1 8 8-8 8"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              fillRule="evenodd"
            />
          </svg>
        </button>
        <div className="hidden md:grid grid-cols-4 gap-7 py-9 w-full">
          {[
            Product1thumbnail,
            Product2thumbnail,
            Product3thumbnail,
            Product4thumbnail,
          ].map((thumb, i) => (
            <img
              key={i}
              src={thumb}
              alt={`Thumbnail ${i + 1}`}
              className={`w-full h-auto rounded-xl cursor-pointer hover:opacity-60 transition-opacity border-2 ${
                i === currentImageIndex
                  ? "border-orange-500 opacity-100"
                  : "border-transparent opacity-80"
              }`}
              onClick={() => setCurrentImageIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
