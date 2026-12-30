import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartItems, selectCartTotal } from '../store/cartSelectors'
const CartItem = lazy(() => import('./CartItem'))

function CartPage() {
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  return <main className="cart-page">
    <h1>Your cart</h1>
    {items.length === 0 ? <p className="cart-empty">Your cart is empty. <Link to="/products">Browse products</Link></p> : <>
      <div className="cart-items">
        {items.map((item) => (
          <Suspense key={item.id} fallback={null}>
            <CartItem item={item} />
          </Suspense>
        ))}
      </div>
      <p className="cart-total">Total: ${total.toFixed(2)}</p>
      <div className="cart-checkout-action"><Link to="/checkout">Continue to checkout</Link></div>
    </>}
  </main>
}

export default CartPage
