
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-main">

        {/* Website Logo */}
        <div
          className="site-logo"
          aria-label="ShoppyGlobe home"
          onClick={closeMenu}
        >
          Shoppy<span>Globe</span>
        </div>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link to="/products" onClick={closeMenu}>
            Products
          </Link>

          <a href="/about" onClick={closeMenu}>
            About
          </a>
        </nav>

        {/* Cart and Mobile Menu */}
        <div className="cart-menu">

          <Link
            className="cart-button"
            to="/cart"
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            Cart
            {cartCount > 0 && (
              <span className="cart-count" aria-label={`${cartCount} items in cart`}>
                {cartCount}
              </span>
            )}
          </Link>
          

          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle"
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
