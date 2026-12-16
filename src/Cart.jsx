
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css";
import { ToastContainer,toast } from "react-toastify";
import { clearCart, decrement, increment, removeFromCart } from "./CartSlice";

function Cart() {

  // Get cart products from global state
  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  let dispatch = useDispatch();
  return (
    <div className="cart-container">
      <ToastContainer position="top-right" autoClose={5000} />
      <h1>My Cart 🛒</h1>
      <p className="cart-subtitle">
        Your shopping cart
      </p>

      <div className="cart-content">

        <div className="cart-products">

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="cart-icon">🛍️</div>
              <h2>Your cart is empty!</h2>
              <p>Looks like you haven't added anything yet.</p>
            </div>
          ) : (

            cartItems.map((item, index) => (

              <div className="cart-item" key={item.id || index}>

                <div className="product-image">
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : item.img ? (
                    <img src={item.img} alt={item.name} />
                  ) : (
                    <span>{item.icon || "🛒"}</span>
                  )}
                </div>

                <div className="product-details">
                  <h3>{item.name}</h3>
                  <p>{item.qty || item.quantity || "1 item"}</p>
                  <h4>₹{item.price}</h4>
                  <h4>Quantity: {item.quantity}</h4>
                </div>
                <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
              <button onClick={() => {dispatch(increment(item));toast.success(`Product ${item.name} quantity updated!`);}}>  
                +
              </button>
              <button onClick={() => {dispatch(decrement(item));toast.success(`Product ${item.name} quantity updated!`);}}>  
                -
              </button>


              </div>

            ))

          )}

        </div>

        <div className="cart-summary">

          <h2>Price Details</h2>

          <div className="price-row">
            <span>Items Total</span>
            <span>₹{total}</span>
          </div>

          <div className="price-row">
            <span>Delivery Fee</span>
            <span>₹0</span>
          </div>

          <div className="price-row">
            <span>Handling Fee</span>
            <span>₹0</span>
          </div>

          <hr />

          <div className="total-row">
            <span>Grand Total</span>
            <span>₹{total}</span>
          </div>

          <button className="checkout-btn">
            Proceed to Checkout
          </button>

        </div>
          <button className="checkout-btn" onClick={() => {dispatch( clearCart());toast.error(`Cart cleared successfully!`);}}>
            clear cart
          </button>
      </div>
    </div>
  );
}

export default Cart;
