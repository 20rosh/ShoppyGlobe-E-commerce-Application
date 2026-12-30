import { lazy, Suspense } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import useList from '../utlis/useList'
import { selectFilteredProducts } from '../store/catalogSelectors'
const SearchBar = lazy(() => import('./SearchBar'))
const ProductItem = lazy(() => import('./ProductItem'))

function ProductList({ limit, showSearch = true }) {
  const { loading, error, retry } = useList()
  const products = useSelector(selectFilteredProducts)
  const visibleProducts =
    Number.isInteger(limit) && limit >= 0
      ? products.slice(0, limit)
      : products
  const hasMoreProducts = visibleProducts.length < products.length
  const searchBar = showSearch ? (
    <Suspense fallback={<div className="product-search" role="status">Loading search...</div>}>
      <SearchBar />
    </Suspense>
  ) : null

  if (loading) {
    return (
      <main className="products-section" aria-live="polite">
        {searchBar}
        <p className="products-message">Loading products...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="products-section" aria-live="polite">
        {searchBar}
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
        <p className="products-count">
          {hasMoreProducts
            ? `Showing ${visibleProducts.length} of ${products.length} products`
            : `${products.length} products`}
        </p>
      </div>

      {searchBar}

      {visibleProducts.length === 0 ? (
        <p className="products-message">No products found.</p>
      ) : (
        <div className="products-grid">
          {visibleProducts.map((product) => (
            <Suspense key={product.id} fallback={<article className="product-card" aria-hidden="true" />}>
              <ProductItem product={product} />
            </Suspense>
          ))}
        </div>
      )}
      {hasMoreProducts && (
        <Link className="view-all-products" to="/products">
          View all products
        </Link>
      )}
    </main>
  )
}

ProductList.propTypes = {
  limit: PropTypes.number,
  showSearch: PropTypes.bool,
}

export default ProductList
