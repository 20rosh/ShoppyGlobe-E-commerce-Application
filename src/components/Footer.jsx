import "./Footer.css"
import { Link } from "react-router-dom"

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <p className="footer-logo">Shoppy<span>Globe</span></p>
          <p className="footer-tagline">Find products for everyday life.</p>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#shop">Shop</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
          </ul>
        </nav>

        <p className="footer-copyright">
          © {currentYear} ShoppyGlobe. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer