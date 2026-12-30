
import { StrictMode } from 'react'
import { createElement, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'

import './index.css'
import App from './App.jsx'
import { store } from './store/store.js'

const redirectPath = sessionStorage.getItem('github-pages-redirect')
if (redirectPath) {
  sessionStorage.removeItem('github-pages-redirect')
  window.history.replaceState(
    null,
    '',
    `${import.meta.env.BASE_URL}${redirectPath.replace(/^\/+/, '')}`,
  )
}

const lazyRoute = (load) => createElement(lazy(load))

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: lazyRoute(() => import('../Pages/Home.jsx')) },
        { path: 'products', element: lazyRoute(() => import('./components/ProductList.jsx')) },
        { path: 'products/:id', element: lazyRoute(() => import('./components/ProductDetail.jsx')) },
        { path: 'about', element: lazyRoute(() => import('../Pages/About.jsx')) },
        { path: 'cart', element: lazyRoute(() => import('./components/CartPage.jsx')) },
        { path: 'checkout', element: lazyRoute(() => import('./components/CheckoutPage.jsx')) },
        { path: 'feedback', element: lazyRoute(() => import('./components/Feedback.jsx')) },
        { path: '*', element: lazyRoute(() => import('./components/NotFound.jsx')) },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
