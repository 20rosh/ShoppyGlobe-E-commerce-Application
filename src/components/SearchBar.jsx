function SearchBar() {
  return (
    <div className="product-search" role="search">
      <label className="product-search-label" htmlFor="product-search-input">
        Search products
      </label>
      <input
        id="product-search-input"
        type="search"
        placeholder="Search products..."
      />
      <button type="button" aria-label="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
    </div>
  )
}

export default SearchBar
