import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery } from '../store/catalogSlice'
import { selectSearchQuery } from '../store/catalogSelectors'

function SearchBar() {
  const dispatch = useDispatch()
  const searchQuery = useSelector(selectSearchQuery)

  return (
    <form
      className="product-search"
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="product-search-label" htmlFor="product-search-input">
        Search products
      </label>
      <input
        id="product-search-input"
        type="search"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(event) => dispatch(setSearchQuery(event.target.value))}
      />
      <button type="submit" aria-label="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
    </form>
  )
}

export default SearchBar
