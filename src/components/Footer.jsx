import "./Footer.css"

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <p className="footer-logo">Shoppy<span>Globe</span></p>
          <p className="footer-tagline">Find products for everyday life.</p>
        </div>
        <p className="footer-copyright">
          © {currentYear} ShoppyGlobe. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer