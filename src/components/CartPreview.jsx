import TrashIcon from "/images/icon-delete.svg";
import { useCart } from "../context/CartContext";

export const CartPreview = () => {
  const { cartItems, removeFromCart } = useCart();
  // empty cart handler
  const handleRemove = (id) => {
    removeFromCart(id);
  };

  // total price
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="absolute right-0 top-20 h-auto md:top-25 w-[93vw] min-h-[10vw] md:w-80  mx-auto left-0 md:left-auto md:right-23 bg-white rounded-lg shadow-lg  z-50">
      <h2 className="font-bold b p pl-6">Cart</h2>
      <div className="p-6">
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center py-13 p font-bold">
            Your cart is empty
          </p>
        ) : (
          <div className="flex flex-col space-y-4">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between text-sm"
              >
                <img
                  src={item.thumbnail}
                  alt={item.name}
                  className="w-11 h-11 rounded"
                />
                <div className="flex-1 ml-3">
                  <p className="text-gray-500 p font-normal text-sm ">
                    {item.name}
                  </p>
                  <p className="text-gray-500 p font-normal text-sm tracking-wide">
                    ${item.price}.00 × {item.quantity}{" "}
                    <span className="ml-0.5 font-bold p text-black">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="ml-2 hover:opacity-70"
                >
                  <img src={TrashIcon} alt="Remove" className="w-3.5 h-4" />
                </button>
              </div>
            ))}

            <button className="w-full bg-orange-400 text-black font-bold p py-4 rounded-lg hover:bg-orange-600 mt-4">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
