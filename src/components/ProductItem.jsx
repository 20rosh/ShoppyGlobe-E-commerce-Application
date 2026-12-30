import { lazy, Suspense, useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import { selectCartItemQuantity } from '../store/cartSelectors'
const CartAddedNotice = lazy(() => import('./CartAddedNotice'))

function ProductItem({ product }) {
  const dispatch = useDispatch()
  const [addedToCart, setAddedToCart] = useState(false)
  const itemQuantity = useSelector((state) =>
    selectCartItemQuantity(state, product?.id),
  )

  if (!product) {
    return null
  }

  const discount = Number(product.discountPercentage) > 0
    ? Math.round(product.discountPercentage)
    : null
  return (
    <article className="product-card">
      <Link
        className="product-image-wrap"
        to={`/products/${product.id}`}
        aria-label={`View ${product.title}`}
      >
        <img
          className="product-image"
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          decoding="async"
        />
        {discount !== null && (
          <span className="product-discount">-{discount}%</span>
        )}
      </Link>

      <div className="product-details">
        {product.category && (
          <p className="product-category">{product.category}</p>
        )}
        <h2 className="product-title">
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h2>
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
        <div className="product-meta">
          <span className="product-price">
            ${Number(product.price).toFixed(2)}
          </span>
          {product.rating !== undefined && (
            <span
              className="product-rating"
              aria-label={`Rated ${product.rating} out of 5`}
            >
              <span aria-hidden="true">★</span> {product.rating}
            </span>
          )}
        </div>
        <button
          className="add-to-cart-button"
          type="button"
          disabled={product.stock === 0}
          onClick={() => {
            dispatch(addToCart(product))
            setAddedToCart(true)
          }}
        >
          Add to cart
        </button>
        {addedToCart && itemQuantity > 0 && (
          <Suspense fallback={null}>
            <CartAddedNotice quantity={itemQuantity} />
          </Suspense>
        )}
      </div>
    </article>
  )
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
    discountPercentage: PropTypes.number,
    category: PropTypes.string,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
    rating: PropTypes.number,
    stock: PropTypes.number,
  }).isRequired,
}

export default ProductItem
