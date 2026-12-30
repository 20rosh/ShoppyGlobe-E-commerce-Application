export const selectCartItems = (state) => state.cart.items

export const selectCartCount = (state) =>
  selectCartItems(state).reduce((total, item) => total + item.quantity, 0)

export const selectCartTotal = (state) =>
  selectCartItems(state).reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  )

export const selectCartItemQuantity = (state, productId) =>
  selectCartItems(state).find((item) => item.id === productId)?.quantity ?? 0
