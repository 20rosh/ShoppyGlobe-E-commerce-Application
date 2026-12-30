import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { changeQuantity, removeFromCart } from '../store/cartSlice'
import { selectCartItems, selectCartTotal } from '../store/cartSelectors'

function CartPage() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  return <main className="cart-page">
    <h1>Your cart</h1>
    {items.length === 0 ? <p className="cart-empty">Your cart is empty. <Link to="/products">Browse products</Link></p> : <>
      <div className="cart-items">{items.map((item) => <article className="cart-item" key={item.id}>
        <img src={item.thumbnail} alt={item.title} loading="lazy" decoding="async" />
        <div className="cart-item-info"><h2>{item.title}</h2><p>${Number(item.price).toFixed(2)}</p>
          <label>Quantity <input aria-label={`Quantity for ${item.title}`} type="number" min="1" value={item.quantity} onChange={(event) => dispatch(changeQuantity({ id: item.id, quantity: Number(event.target.value) }))} /></label>
        </div>
        <button
          className="cart-item-remove"
          type="button"
          aria-label={`Remove ${item.title} from cart`}
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </article>)}</div>
      <p className="cart-total">Total: ${total.toFixed(2)}</p>
      <div className="cart-checkout-action"><Link to="/checkout">Continue to checkout</Link></div>
    </>}
  </main>
}

export default CartPage
