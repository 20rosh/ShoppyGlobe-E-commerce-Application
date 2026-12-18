
import { Link } from 'react-router-dom'
import { useCart } from '../src/context/useCart.js'

function Cart() {
  const {
    cartItems,
    cartTotal,
    removeFromCart,
    updateQuantity,
  } = useCart()

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <h1>My Shopping Cart</h1>
        <p>Your cart is currently empty.</p>
        <Link className="detail-back-link" to="/">Continue shopping</Link>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <h1>My Shopping Cart</h1>

      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-item-info">
                <h2>{item.title}</h2>
                <p>${Number(item.price).toFixed(2)}</p>
                <div className="cart-quantity">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.title} quantity`}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.title} quantity`}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="cart-remove"
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div>
            <span>Subtotal</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default Cart
