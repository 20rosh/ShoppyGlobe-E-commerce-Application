import { useCallback, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { setProducts } from '../store/catalogSlice'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=200'

function useList() {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)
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
          dispatch(setProducts(data.products))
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
  }, [dispatch, requestId])

  const retry = useCallback(() => {
    setRequestId((currentRequestId) => currentRequestId + 1)
  }, [])

  return {
    loading,
    error,
    retry,
  }
}

export default useList
