import { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";

const Header = lazy(() => import("./components/Header"));
const Footer = lazy(() => import("./components/Footer"));

import "./App.css";
import "./components/Header.css";

function App() {
  return (
    <Suspense fallback={<div className="component-loading" role="status">Loading page...</div>}>
      <>
      <Header />
      <Outlet />
      <Footer/>
      </>
    </Suspense>
  );
}

export default App;
