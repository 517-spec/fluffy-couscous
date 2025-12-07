import { useState } from "react";
import { useCart } from "../context/CartContext";
import PlusIcon from "/images/icon-plus.svg";
import MinusIcon from "/images/icon-minus.svg";

export const ProductInfo = ({ product }) => {
  const { addItemToCart } = useCart();
  const [quantity, setQuantity] = useState(0);

  const increment = () => {
    setQuantity((q) => q + 1);
  };

  const decrement = () => {
    setQuantity((q) => (q > 0 ? q - 1 : 0));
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

  return (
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
  );
};
