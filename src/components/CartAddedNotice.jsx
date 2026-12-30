import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

function CartAddedNotice({ quantity }) {
  return (
    <div className="cart-add-confirmation" role="status" aria-live="polite">
      <span className="cart-add-check" aria-hidden="true">
        <svg viewBox="0 0 20 20">
          <path d="m5 10 3.2 3.2L15.5 6" />
        </svg>
      </span>
      <span className="cart-add-copy">
        <strong>Added to cart</strong>
        <span>
          {quantity} {quantity === 1 ? 'item' : 'items'} in your cart
        </span>
      </span>
      <Link className="cart-add-link" to="/cart">
        View cart <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}

CartAddedNotice.propTypes = {
  quantity: PropTypes.number.isRequired,
}

export default CartAddedNotice
