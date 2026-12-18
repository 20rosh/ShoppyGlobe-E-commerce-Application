import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Header = lazy(() => import("./components/Header"));
const ProductDetail = lazy(() => import("./components/ProductDetail"));
const ProductList = lazy(() => import("./components/ProductList"));
const Home = lazy(() => import("../Pages/Home"));
const About = lazy(() => import("../Pages/About"));
const CartPage = lazy(() => import("./components/CartPage"));
const Feedback = lazy(() => import("./components/Feedback"));
const Footer = lazy(() => import("./components/Footer"));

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
        <Route path="/feedback" element={<Feedback />} />
      </Routes>

      <Footer/>
      </>
    </Suspense>
  );
}

export default App;
