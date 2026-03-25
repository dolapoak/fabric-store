import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import ThemeToggle from "./ThemeToggle";
import { FiMenu, FiX } from "react-icons/fi";
import { FiShoppingCart } from "react-icons/fi";

function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/">
          <h1 className="text-yellow-500 font-bold text-xl tracking-wide">
            DMX FABRICS
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-yellow-500">
            HOME
          </Link>

          <Link to="/shop" className="hover:text-yellow-500">
            SHOP
          </Link>

          <Link to="/cart" className="relative">
            <FiShoppingCart size={22} />

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-black px-6 pb-6 flex flex-col gap-4">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            HOME
          </Link>

          <Link to="/shop" onClick={() => setMenuOpen(false)}>
            SHOP
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            CART ({cart.length})
          </Link>

          <ThemeToggle />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
