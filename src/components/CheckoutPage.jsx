import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartItems, selectCartTotal } from '../store/cartSelectors'

function CheckoutPage() {
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  return <main className="checkout-page">
    <h1>Checkout</h1>
    {items.length === 0 ? <section className="checkout-empty">
      <p>Your cart is empty. Add items before checking out.</p>
      <Link to="/products">Browse products</Link>
    </section> : <div className="checkout-layout">
      <form className="checkout-form" onSubmit={(event) => event.preventDefault()}>
        <h2>Delivery details</h2>
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Address<input name="address" autoComplete="street-address" required /></label>
        <div className="checkout-address-row">
          <label>City<input name="city" autoComplete="address-level2" required /></label>
          <label>Postal code<input name="postalCode" autoComplete="postal-code" required /></label>
        </div>
        <button type="submit">Place order</button>
        <p className="checkout-note">Order placement is not connected yet.</p>
      </form>
      <section className="checkout-summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <ul>{items.map((item) => <li key={item.id}>
          <span>{item.title} × {item.quantity}</span>
          <strong>${(Number(item.price) * item.quantity).toFixed(2)}</strong>
        </li>)}</ul>
        <p className="checkout-total"><span>Total</span><strong>${total.toFixed(2)}</strong></p>
        <Link to="/cart">Edit cart</Link>
      </section>
    </div>}
  </main>
}

export default CheckoutPage
