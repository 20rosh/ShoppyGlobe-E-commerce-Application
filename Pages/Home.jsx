
import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
const ProductList = lazy(() => import('../src/components/ProductList'))
const SearchBar = lazy(() => import('../src/components/SearchBar'))
import './Home.css'

function Home() {
  const location = useLocation()
  const orderPlaced = location.state?.orderPlaced === true

  return (
    <main className="home-page">
      {orderPlaced && <p className="order-confirmation" role="status">Order placed</p>}

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">YOUR EVERYDAY SHOPPING DESTINATION</span>

          <h1>
            Discover More.
            <br />
            <span>Shop Better.</span>
          </h1>

          <p>
            Find everything you love in one place.
            Explore amazing products, great deals and
            everyday essentials at ShoppyGlobe.
          </p>

          <a href="#shop" className="shop-now-btn">
            Shop Now <span>→</span>
          </a>

          <div className="hero-stats">
            <div>
              <strong>1000+</strong>
              <small>Happy Customers</small>
            </div>
            <div>
              <strong>100+</strong>
              <small>Products</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <div className="shopping-emoji">🛍️</div>
            <div className="floating-tag tag-one">✨ Great Deals</div>
            <div className="floating-tag tag-two">💝 Shop with Love</div>
          </div>
        </div>
      </section>

      {/* Shopping Benefits */}
      <section className="benefits-section">
        <div className="benefit-item">
          <span>🚚</span>
          <div>
            <h3>Free Delivery</h3>
            <p>On selected orders</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>🔒</span>
          <div>
            <h3>Secure Shopping</h3>
            <p>Safe shopping experience</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>💝</span>
          <div>
            <h3>Best Deals</h3>
            <p>Great value every day</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>↩️</span>
          <div>
            <h3>Easy Returns</h3>
            <p>Hassle-free returns</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="section-heading">
          <div>
            <span className="section-tag">EXPLORE MORE</span>
            <h2>Shop by Category</h2>
            <p>Find your favourites with ease.</p>
          </div>
        </div>

        <div className="category-grid">
          <a href="#shop" className="category-card category-beauty">
            <span>💄</span>
            <h3>Beauty</h3>
            <p>Beauty essentials</p>
          </a>

          <a href="#shop" className="category-card category-fashion">
            <span>👗</span>
            <h3>Fashion</h3>
            <p>Style your way</p>
          </a>

          <a href="#shop" className="category-card category-tech">
            <span>🎧</span>
            <h3>Electronics</h3>
            <p>Smart technology</p>
          </a>

          <a href="#shop" className="category-card category-home">
            <span>🏠</span>
            <h3>Home & Living</h3>
            <p>Make life beautiful</p>
          </a>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-section">
        <div>
          <span>MAKE EVERY PURCHASE SPECIAL</span>
          <h2>Little Things. Big Happiness.</h2>
          <p>Discover products that make your everyday life better.</p>
          <a href="#shop">Explore Collection →</a>
        </div>
        <div className="promo-emoji">🎁</div>
      </section>

      <section className="home-search">
        <div className="section-heading">
          <div>
            <span className="section-tag">FIND YOUR FAVOURITES</span>
            <h2>What are you looking for?</h2>
          </div>
        </div>
        <Suspense fallback={<div className="component-loading" role="status">Loading search...</div>}>
          <SearchBar />
        </Suspense>
      </section>

      {/* Products */}
      <section className="home-products" id="shop">
        <div className="section-heading">
          <div>
            <span className="section-tag">HANDPICKED FOR YOU</span>
            <h2>Explore Our Products</h2>
            <p>Discover something you'll love.</p>
          </div>
        </div>

        <Suspense fallback={<div className="component-loading" role="status">Loading products...</div>}>
          <ProductList limit={8} showSearch={false} />
        </Suspense>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div>
          <span>STAY IN THE LOOP</span>
          <h2>Good Things Come to Your Inbox!</h2>
          <p>Stay inspired with the latest shopping updates and offers.</p>
        </div>
        <a href="#shop">Start Shopping →</a>
      </section>

    </main>
  )
}

export default Home
