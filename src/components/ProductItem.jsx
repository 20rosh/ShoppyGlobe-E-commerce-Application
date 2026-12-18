import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartAddedNotice from './CartAddedNotice'

function ProductItem({ product }) {
  const { items, addToCart } = useCart()
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return null
  }

  const discount = Number(product.discountPercentage) > 0
    ? Math.round(product.discountPercentage)
    : null
  const itemQuantity =
    items.find((item) => item.id === product.id)?.quantity ?? 0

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
        {/* <button
          className="add-to-cart-button"
          type="button"
          onClick={() => {
            addToCart(product)
            setAddedToCart(true)
          }}
        >
          Add to cart
        </button> */}
        {addedToCart && itemQuantity > 0 && (
          <CartAddedNotice quantity={itemQuantity} />
        )}
      </div>
    </article>
  )
}

export default ProductItem
