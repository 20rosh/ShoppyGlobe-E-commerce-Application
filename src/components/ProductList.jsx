import { lazy, Suspense } from 'react'
import useList from '../utlis/useList'
const ProductItem = lazy(() => import('./ProductItem'))

function ProductList() {
  const { products, loading, error, retry } = useList()

  if (loading) {
    return (
      <main className="products-section" aria-live="polite">
        <p className="products-message">Loading products...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="products-section" aria-live="polite">
        <p className="products-message products-error">{error}</p>
        <button className="products-retry" type="button" onClick={retry}>
          Try again
        </button>
      </main>
    )
  }

  return (
    <main className="products-section">
      <div className="products-heading">
        <div>
          <p className="products-eyebrow">Find your next favorite</p>
          <h1>Popular products</h1>
        </div>
        <p className="products-count">{products.length} products</p>
      </div>

      {products.length === 0 ? (
        <p className="products-message">No products found.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <Suspense key={product.id} fallback={<article className="product-card" aria-hidden="true" />}>
              <ProductItem product={product} />
            </Suspense>
          ))}
        </div>
      )}
    </main>
  )
}

export default ProductList
