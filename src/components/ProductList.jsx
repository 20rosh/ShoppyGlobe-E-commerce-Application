import useList from '../utlis/useList'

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
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img
                  className="product-image"
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                />
                {product.discountPercentage > 0 && (
                  <span className="product-discount">
                    -{Math.round(product.discountPercentage)}%
                  </span>
                )}
              </div>
              <div className="product-details">
                <p className="product-category">{product.category}</p>
                <h2 className="product-title">{product.title}</h2>
                <p className="product-description">{product.description}</p>
                <div className="product-meta">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
                    <span aria-hidden="true">★</span> {product.rating}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default ProductList
