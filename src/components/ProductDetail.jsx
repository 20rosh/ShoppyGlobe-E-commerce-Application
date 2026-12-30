import { lazy, Suspense, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import { selectCartItemQuantity } from '../store/cartSelectors'
const CartAddedNotice = lazy(() => import('./CartAddedNotice'))

function ProductDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addedToCart, setAddedToCart] = useState(false)
  const itemQuantity = useSelector((state) =>
    selectCartItemQuantity(state, product?.id),
  )

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProduct() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Could not load product (HTTP ${response.status}).`)
        }

        setProduct(await response.json())
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : 'Could not load product.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProduct()
    return () => controller.abort()
  }, [id])

  if (loading) {
    return <main className="product-detail-page"><p>Loading product...</p></main>
  }

  if (error) {
    return (
      <main className="product-detail-page">
        <p className="product-detail-error">{error}</p>
        <Link className="detail-back-link" to="/">Back to products</Link>
      </main>
    )
  }

  if (!product) {
    return null
  }

  return (
    <main className="product-detail-page">
      <Link className="detail-back-link" to="/">← Back to products</Link>

      <section className="product-detail-card">
        <div className="product-detail-gallery">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-detail-image"
            loading="lazy"
            decoding="async"
          />
          {product.discountPercentage > 0 && (
            <span className="product-discount">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>

        <div className="product-detail-info">
          <p className="product-category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-detail-brand">Brand: {product.brand || 'Other'}</p>
          <div className="product-detail-rating">
            <span aria-hidden="true">★</span> {product.rating} / 5
          </div>
          <p className="product-detail-description">{product.description}</p>

          <div className="product-detail-price">
            ${Number(product.price).toFixed(2)}
          </div>

          {product.stock !== undefined && (
            <p className={product.stock > 0 ? 'in-stock' : 'out-of-stock'}>
              {product.stock > 0 ? `In stock (${product.stock} available)` : 'Out of stock'}
            </p>
          )}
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
            <Suspense fallback={null}><CartAddedNotice quantity={itemQuantity} /></Suspense>
          )}
        </div>
      </section>
    </main>
  )
}

export default ProductDetail
