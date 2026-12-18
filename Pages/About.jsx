
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <main className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">GET TO KNOW US</span>

          <h1>
            Shopping Made
            <br />
            <span>Simple & Special.</span>
          </h1>

          <p>
            Welcome to ShoppyGlobe, your everyday shopping
            destination. We bring together quality products,
            great value and a delightful shopping experience.
          </p>

          <Link to="/" className="about-shop-btn">
            Explore Products →
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-image-circle">
            <span>🛍️</span>
            <div className="about-floating about-float-one">
              ✨ Quality Products
            </div>
            <div className="about-floating about-float-two">
              💝 Happy Shopping
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story-section">
        <div className="story-visual">
          <div className="story-icon">🎁</div>
          <span>SHOP • DISCOVER • ENJOY</span>
        </div>

        <div className="story-content">
          <span className="about-tag">OUR STORY</span>
          <h2>A Little About ShoppyGlobe</h2>

          <p>
            ShoppyGlobe was created with one simple idea:
            making online shopping convenient, enjoyable
            and accessible.
          </p>

          <p>
            We believe shopping should be more than just
            buying products. It should be about discovering
            things you love, finding everyday essentials
            and enjoying a smooth shopping experience.
          </p>

          <p>
            From fashion and beauty to electronics and
            home essentials, ShoppyGlobe brings a variety
            of products together in one place.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>
            To make online shopping simple and convenient
            by bringing a variety of products together
            with an easy-to-use shopping experience.
          </p>
        </div>

        <div className="mission-card">
          <div className="mission-icon">🌟</div>
          <h3>Our Vision</h3>
          <p>
            To build a shopping destination where customers
            can discover products they love and enjoy
            shopping with confidence.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us-section">
        <div className="about-section-heading">
          <span className="about-tag">THE SHOPPY GLOBE EXPERIENCE</span>
          <h2>Why Choose Us?</h2>
          <p>Making your shopping journey better, every day.</p>
        </div>

        <div className="why-us-grid">
          <div className="why-card">
            <span>🛒</span>
            <h3>Wide Collection</h3>
            <p>
              Explore different categories and discover
              products for your everyday needs.
            </p>
          </div>

          <div className="why-card">
            <span>💰</span>
            <h3>Great Value</h3>
            <p>
              Discover products at prices that make
              shopping more enjoyable.
            </p>
          </div>

          <div className="why-card">
            <span>🔒</span>
            <h3>Easy Experience</h3>
            <p>
              Enjoy a simple and convenient way to
              browse and shop online.
            </p>
          </div>

          <div className="why-card">
            <span>💝</span>
            <h3>Customer First</h3>
            <p>
              We focus on creating a smooth and
              enjoyable shopping journey.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div>
          <span>YOUR NEXT FAVOURITE FIND AWAITS</span>
          <h2>Ready to Explore?</h2>
          <p>
            Discover something special with ShoppyGlobe.
          </p>
        </div>

        <Link to="/" className="about-cta-btn">
          Start Shopping →
        </Link>
      </section>

    </main>
  )
}

export default About
