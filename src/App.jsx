import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Header = lazy(() => import("./components/Header"));
const ProductDetail = lazy(() => import("./components/ProductDetail"));
const ProductList = lazy(() => import("./components/ProductList"));
const Home = lazy(() => import("../Pages/Home"));
const About = lazy(() => import("../Pages/About"));
const CartPage = lazy(() => import("./components/CartPage"));

import "./App.css";
import "./components/Header.css";

function App() {
  return (
    <Suspense fallback={<div className="component-loading" role="status">Loading page...</div>}>
      <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />

        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<CartPage />} />

      </Routes>
      </>
    </Suspense>
  );
}

export default App;
