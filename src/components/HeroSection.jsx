import { useState } from "react";
import { useCart } from "../context/CartContext";

import CartIcon from "../images/icon-cart.svg";
import PlusIcon from "../images/icon-plus.svg";
import MinusIcon from "../images/icon-minus.svg";
import PreviousIcon from "../images/icon-previous.svg";
import CloseIcon from "../images/icon-close.svg";
import NextIcon from "../images/icon-next.svg";

import Product1 from "../images/image-product-1.jpg";
import Product2 from "../images/image-product-2.jpg";
import Product3 from "../images/image-product-3.jpg";
import Product4 from "../images/image-product-4.jpg";

import Product1thumbnail from "../images/image-product-1-thumbnail.jpg";
import Product2thumbnail from "../images/image-product-2-thumbnail.jpg";
import Product3thumbnail from "../images/image-product-3-thumbnail.jpg";
import Product4thumbnail from "../images/image-product-4-thumbnail.jpg";

export const HeroSection = () => {
  const { addItemToCart } = useCart();

  const [quantity, setQuantity] = useState(0);

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const productImages = [Product1, Product2, Product3, Product4];
  const productThumbnails = [
    Product1thumbnail,
    Product2thumbnail,
    Product3thumbnail,
    Product4thumbnail,
  ];

  const product = {
    id: 1,
    name: "Fall Limited Edition Sneakers",
    price: 125.0,
    image: Product1thumbnail, // small thumbnail for preview
  };

  const increment = () => {
    setQuantity((q) => q + 1);
    console.log("Increment clicked");
  };

  const decrement = () => {
    setQuantity((q) => (q > 0 ? q - 1 : 0));
    console.log("Decrement clicked");
  };

  const handleAddToCart = () => {
    if (quantity === 0) return;
    addItemToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      thumbnail: product.image,
    }),
      setQuantity(0);
  };

  const openLightbox = (i) => {
    setCurrentImageIndex(i);
    setIsLightboxOpen(true);
  };

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);

  const prevImage = () =>
    setCurrentImageIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );

  return (
    <div className="wrap two-column-layout">
      <div className="">
        {/* LightBox Overlay -Only visible on desktop */}
        {isLightboxOpen && (
          <div className="fixed inset-0 backdrop-brightness-25 hidden md:flex flex-col items-center justify-center z-50">
            {/* Close Button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-0 right-0 md:top-16 md:right-119 cursor-pointer text-white text-3xl font-bold hover:text-orange-500 transition-colors"
            >
              <svg width="14" height="15" xmlns="http://www.w3.org/2000/svg">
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
                <svg width="12" height="18" xmlns="http://www.w3.org/2000/svg">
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
                className="rounded-xl w-[400px] h-auto object-cover cursor-pointer"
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
                  className={`w-16 h-16 rounded-xl border-2 cursor-pointer hover:opacity-60  ${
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
            className="w-full h-[55vw] aspect-auto md:aspect-auto md:object-cover md:h-full rounded-none md:rounded-xl mx-auto md:cursor-pointer"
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

      <div className="wrapping">
        <h1 className="p text-left h1 text-gray-500 tracking-widest font-bold">
          SNEAKER COMPANY
        </h1>
        <h1 className="p h2 font-bold py-4">Fall Limited Edition Sneakers</h1>
        <p className="p text-gray-500 break-words max-w-full pt-7  font-normal text-base">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole, they’ll withstand everything
          the weather can offer.
        </p>
        <div className="flex flex-row items-center space-y-2 gap-4 md:block py-6 justify-between">
          <div className="flex space-x-4 ">
            <p className="h3 font-bold dollar">125.00</p>
            <span className="h5 px-3 py-0.5 text-white rounded-lg font-bold items-center justify-center">
              50%
            </span>
          </div>

          <p className="p text-gray-400 line-through text-l font-bold dollar">
            250.00
          </p>
        </div>

        <div className="checkout-layout pb-15">
          <div className="rounded-xl bg-gray-100 p-3  text-black items-center justify-between">
            <div className=" flex items-center justify-between p">
              <button
                type="button"
                onClick={decrement}
                className="p-2"
                aria-label="Decrease quantity"
              >
                <img
                  src={MinusIcon}
                  alt="Minus icon"
                  className="justify-end cursor-pointer hover:opacity-60 transition-opacity"
                />
              </button>
              <div className=" text-lg text-black-700 items-center justify-center">
                <strong>{quantity}</strong>
              </div>

              <button
                type="button"
                onClick={increment}
                className="p-2"
                aria-label="Increase quantity"
              >
                <img
                  src={PlusIcon}
                  alt="Plus icon"
                  className="justify-start cursor-pointer hover:opacity-60 transition-opacity"
                />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="rounded-xl p-3 bg-orange-400 text-black flex items-center justify-center cursor-pointer hover:opacity-60 transition-opacity"
          >
            <div className="space-x-4 flex items-center justify-between">
              <svg
                viewBox="0 0 22 20"
                preserveAspectRatio="xMidYMid meet"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5
                h-5
                md:w-5
                md:h-4"
              >
                <path
                  d="M20.925 3.641H3.863L3.61.816A.896.896 0 0 0 2.717 0H.897a.896.896 0 1 0 0 1.792h1l1.031 11.483c.073.828.52 1.726 1.291 2.336C2.83 17.385 4.099 20 6.359 20c1.875 0 3.197-1.87 2.554-3.642h4.905c-.642 1.77.677 3.642 2.555 3.642a2.72 2.72 0 0 0 2.717-2.717 2.72 2.72 0 0 0-2.717-2.717H6.365c-.681 0-1.274-.41-1.53-1.009l14.321-.842a.896.896 0 0 0 .817-.677l1.821-7.283a.897.897 0 0 0-.87-1.114ZM6.358 18.208a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm10.015 0a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm2.021-7.243-13.8.81-.57-6.341h15.753l-1.383 5.53Z"
                  fill="currentColor"
                  fillRule="nonzero"
                />
              </svg>
              <span className="font-bold p">Add to cart</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

//   $125.00 50% $250.00 0 Add to cart
