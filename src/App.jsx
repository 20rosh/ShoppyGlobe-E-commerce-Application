import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ProductDetail from "./components/ProductDetail";
import ProductList from "./components/ProductList";
import Home from "../Pages/Home";
import About from "../Pages/About";
import CartPage from "./components/CartPage";

import "./App.css";
import "./components/Header.css";

function App() {
  return (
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
  );
}

export default App;
