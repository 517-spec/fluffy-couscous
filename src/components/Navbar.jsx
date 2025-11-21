import { useState } from "react";
import LogoIcon from "../images/logo.svg";
import MenuIcon from "../images/icon-menu.svg";
useState;
import AvatarIcon from "../images/image-avatar.png";
import CloseIcon from "../images/icon-close.svg";
import { CartPreview } from "../components/CartPreview";
import { useCart } from "../context/CartContext";

const navItems = [
  { name: "Collections", href: "#collections" },
  { name: "Men", href: "#men" },
  { name: "Women", href: "#women" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 🟧 from CartContext
  const { cartItems, totalQuantity } = useCart();

  return (
    <div className="bg-white wrapper ">
      <div className="a header flex items-center justify-between ">
        <div className="flex items-center justify-between md:space-x-8 space-x-5.5">
          {/* LEFT: Mobile Button + Logo + Menu */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <img
              src={MenuIcon}
              alt="Menu icon"
              className="w-[4vw] h-[4vw] md:hidden"
            />
          </button>

          {/* Mobile Menu Button */}
          <div className="flex justify-between items-center -ml-7">
            <button
              onClick={() => setIsMenuOpen(!setIsMenuOpen)}
              className="md:hidden"
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            >
              {/* // {isMenuOpen ? <CloseIcon /> : <MenuIcon />} */}
            </button>
          </div>

          {/* Logo */}

          <img src={LogoIcon} alt="Logo icon" className="object-fill" />

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-7.5 ml-5">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="link-underline text-gray-500 hover:text-black transition duration-300 text-sm p font-normal"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: Cart + Avatar */}
        <div className="flex items-center justify-end md:space-x-8 space-x-5">
          <button
            className="cursor-pointer relative"
            onClick={() => setIsCartOpen((prev) => !prev)}
          >
            <svg width="22" height="20" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M20.925 3.641H3.863L3.61.816A.896.896 0 0 0 2.717 0H.897a.896.896 0 1 0 0 1.792h1l1.031 11.483c.073.828.52 1.726 1.291 2.336C2.83 17.385 4.099 20 6.359 20c1.875 0 3.197-1.87 2.554-3.642h4.905c-.642 1.77.677 3.642 2.555 3.642a2.72 2.72 0 0 0 2.717-2.717 2.72 2.72 0 0 0-2.717-2.717H6.365c-.681 0-1.274-.41-1.53-1.009l14.321-.842a.896.896 0 0 0 .817-.677l1.821-7.283a.897.897 0 0 0-.87-1.114ZM6.358 18.208a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm10.015 0a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm2.021-7.243-13.8.81-.57-6.341h15.753l-1.383 5.53Z"
                fill="currentColor"
                fillRule="nonzero"
              />
            </svg>
            {totalQuantity > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white c font-bold rounded-full w-5 h-3 flex items-center justify-center">
                {totalQuantity}
              </span>
            )}
          </button>
          {/* ✅ Cart Preview dropdown */}
          {isCartOpen && <CartPreview />}
          <button>
            <img
              src={AvatarIcon}
              alt="Avatar icon"
              className="w-11 h-11 justify-between rounded-full p-1 hover:ring-2 hover:ring-orange-500 transition cursor-pointer"
            />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Out Menu */}
      {isMenuOpen && (
        <div
          className="fixed top-0 left-0 h-full w-70 md:hidden bg-white  space-y-1 p-9 flex items-center justify-start"
          onClick={() => setIsMenuOpen(false)}
        >
          {/* {Close Button} */}
          <button className="" onClick={() => setIsMenuOpen(false)}>
            <img
              src={CloseIcon}
              alt="Close icon"
              className="w-4 h-4 md:hidden fixed top-5 left-6"
            />
          </button>

          {/* {Menu Items} */}
          <ul className="flex flex-col space-y-5 px-4 py-20 fixed top-2 left-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="text-xl text-black font-bold p">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
