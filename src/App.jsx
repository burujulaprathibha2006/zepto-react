
import React from "react";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Cart from "./Cart";

import {
  Link,
  Route,
  Routes,
  BrowserRouter,
  Navigate
} from "react-router-dom";

import { useSelector } from "react-redux";

function App() {

  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  return (
    <BrowserRouter>

      <div className="app">

        {/* Navigation Bar */}
        <nav className="navbar">

          <h2 className="logo">🛒 Zepto</h2>

          <div className="nav-links">

            <Link to="/home">Home</Link>

            <Link to="/veg">Veg</Link>

            <Link to="/nonveg">Non Veg</Link>

            <Link to="/cart">
              Cart ({cartItems.length})
            </Link>

          </div>

        </nav>

        {/* Pages */}
        <Routes>

          <Route
            path="/"
            element={<Navigate to="/home" />}
          />

          <Route
            path="/home"
            element={<Home />}
          />

          <Route
            path="/veg"
            element={<Veg />}
          />

          <Route
            path="/nonveg"
            element={<Nonveg />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
