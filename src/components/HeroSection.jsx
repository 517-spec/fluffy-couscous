import { ImageGallery } from "./ImageGallery";
import { ProductInfo } from "./ProductInfo";

import Product1thumbnail from "/images/image-product-1-thumbnail.jpg";

export const HeroSection = () => {
  const product = {
    id: 1,
    name: "Fall Limited Edition Sneakers",
    price: 125.0,
    image: Product1thumbnail, // small thumbnail for preview
  };

  return (
    <div className="wrap two-column-layout">
      <ImageGallery />
      <div className="wrapping">
        <h1 className="p text-left h1 text-gray-500 tracking-widest font-bold">
          SNEAKER COMPANY
        </h1>
        <h1 className="p h2 font-bold py-4">Fall Limited Edition Sneakers</h1>
        <p className="p text-gray-500 wrap-break-words max-w-full pt-7  font-normal text-base">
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
        <ProductInfo product={product} />
      </div>
    </div>
  );
};
