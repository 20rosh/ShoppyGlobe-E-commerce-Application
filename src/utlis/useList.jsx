import { useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=50'

function useList() {
  // Products – stores the products received from the API.
  const [products, setProducts] = useState([])
  // Loading – tells whether products are being fetched.
  const [loading, setLoading] = useState(true)
  // Error – stores an error message if something goes wrong.
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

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

        if (!Array.isArray(data.products)) {
          throw new Error('The products response was not in the expected format.')
        }

        setProducts(data.products)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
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
  }, [reloadKey])

  return {
    products,
    loading,
    error,
    retry: () => setReloadKey((key) => key + 1),
  }
}

export default useList
