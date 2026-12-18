import { useCallback, useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=0'

function useList() {
  // Products – stores the products received from the API.
  const [products, setProducts] = useState([])
  // Loading – tells whether products are being fetched.
  const [loading, setLoading] = useState(true)
  // Error – stores an error message if something goes wrong.
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProducts() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error(`Could not load products (HTTP ${response.status}).`)
        }

        const data = await response.json()

        if (!Array.isArray(data?.products)) {
          throw new Error('The products response was not in the expected format.')
        }

        if (!controller.signal.aborted) {
          setProducts(data.products)
        }
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Could not load products.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [requestId])

  const retry = useCallback(() => {
    setRequestId((currentRequestId) => currentRequestId + 1)
  }, [])

  return {
    products,
    loading,
    error,
    retry,
  }
}

export default useList
