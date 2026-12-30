import { createSelector } from '@reduxjs/toolkit'

export const selectProducts = (state) => state.catalog.products
export const selectSearchQuery = (state) => state.catalog.searchQuery

export const selectFilteredProducts = createSelector(
  [selectProducts, selectSearchQuery],
  (products, searchQuery) => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) {
      return products
    }

    return products.filter((product) =>
      [product.title, product.description, product.category, product.brand]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    )
  },
)
