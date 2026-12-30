import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  products: [],
  searchQuery: '',
}

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setProducts(state, action) {
      state.products = action.payload
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
  },
})

export const { setProducts, setSearchQuery } = catalogSlice.actions
export default catalogSlice.reducer
