import React from 'react'

function SearchBar() {
  return (
  <>
   <form className="header-search" role="search">
        <label className="visually-hidden" htmlFor="site-search">
          Search products
        </label>
        <input
          id="site-search"
          name="q"
          type="search"
          placeholder="Search products..."
        />
        <button type="submit" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        </button>
      </form></>
  )
}

export default SearchBar;