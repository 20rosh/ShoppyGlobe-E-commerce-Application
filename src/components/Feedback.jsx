import { Link } from 'react-router-dom'
import './Feedback.css'

function Feedback() {
  return (
    <main className="feedback-page">
      <Link className="feedback-back-link" to="/">
        ← Back to home
      </Link>

      <section className="feedback-card">
        <p className="feedback-eyebrow">We value your feedback</p>
        <h1>Share your thoughts</h1>
        <p className="feedback-intro">
          Tell us about your shopping experience at ShoppyGlobe.
        </p>

        <form
          className="feedback-form"
          aria-label="Feedback about our shop"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="feedback-name">Name</label>
          <input
            id="feedback-name"
            name="name"
            type="text"
            placeholder="Your name"
          />

          <label htmlFor="feedback-comment">Comment</label>
          <textarea
            id="feedback-comment"
            name="comment"
            rows="5"
            placeholder="Tell us what you think..."
          />

          <button type="button">Send feedback</button>
          <p className="feedback-note">
            This form is a preview and does not submit or save feedback.
          </p>
        </form>
      </section>
    </main>
  )
}

export default Feedback
