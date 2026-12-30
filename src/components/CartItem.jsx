import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'
import { changeQuantity, removeFromCart } from '../store/cartSlice'

function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <article className="cart-item">
      <img src={item.thumbnail} alt={item.title} loading="lazy" decoding="async" />
      <div className="cart-item-info">
        <h2>{item.title}</h2>
        <p>${Number(item.price).toFixed(2)}</p>
        <label>
          Quantity
          <input
            aria-label={`Quantity for ${item.title}`}
            type="number"
            min="1"
            value={item.quantity}
            onChange={(event) =>
              dispatch(changeQuantity({
                id: item.id,
                quantity: Number(event.target.value),
              }))
            }
          />
        </label>
      </div>
      <button
        className="cart-item-remove"
        type="button"
        aria-label={`Remove ${item.title} from cart`}
        onClick={() => dispatch(removeFromCart(item.id))}
      >
        Remove
      </button>
    </article>
  )
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
}

export default CartItem
