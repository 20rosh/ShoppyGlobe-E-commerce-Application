import { Link, useLocation } from 'react-router-dom'

function NotFound() {
  const { pathname } = useLocation()

  return (
    <main className="not-found-page" aria-labelledby="not-found-title">
      <p className="not-found-code">404</p>
      <h1 id="not-found-title">Page not found</h1>
      <p>
        The requested path <code>{pathname}</code> does not match a page on
        ShoppyGlobe.
      </p>
      <nav className="not-found-links" aria-label="Not found page navigation">
        <Link to="/">Go to Home</Link>
        <Link to="/products">Browse products</Link>
      </nav>
    </main>
  )
}

export default NotFound
