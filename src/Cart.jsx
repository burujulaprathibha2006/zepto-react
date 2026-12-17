import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import QRCode from "react-qr-code";
import "./Cart.css";

import { ToastContainer, toast } from "react-toastify";

import {
  clearCart,
  decrement,
  increment,
  removeFromCart
} from "./CartSlice";

function Cart() {

  // Get cart products from Redux
  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  const dispatch = useDispatch();

  // Calculate total amount
  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * (item.quantity || 1),
    0
  );

  // QR code visibility
  const [showQR, setShowQR] = useState(false);

  // UPI payment URL
  const upiLink = `upi://pay?pa=YOUR_UPI_ID&pn=LokeshStore&am=${total.toFixed(2)}&cu=INR`;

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
                  <p>{item.qty || "1 item"}</p>
                  <h4>₹{item.price}</h4>
                  <h4>Quantity: {item.quantity || 1}</h4>
                </div>

                <button onClick={() => {
                  dispatch(removeFromCart(item));
                  toast.error(`Product ${item.name} removed from cart successfully!`);
                }}>
                  Remove
                </button>

                <button onClick={() => {
                  dispatch(increment(item));
                  toast.success(`Product ${item.name} quantity updated!`);
                }}>
                  +
                </button>

                <button onClick={() => {
                  dispatch(decrement(item));
                  toast.success(`Product ${item.name} quantity updated!`);
                }}>
                  -
                </button>

              </div>

            ))

          )}

        </div>

        {/* Price Summary */}

        <div className="cart-summary">

          <h2>Price Details</h2>

          <div className="price-row">
            <span>Items Total</span>
            <span>₹{total.toFixed(2)}</span>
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
            <span>₹{total.toFixed(2)}</span>
          </div>

          {/* Checkout Button */}

          <button
            className="checkout-btn"
            disabled={cartItems.length === 0}
            onClick={() => {
              setShowQR(true);
              toast.success("UPI QR Code generated!");
            }}
          >
            Proceed to Checkout
          </button>

          {/* Clear Cart */}

          <button
            className="checkout-btn"
            onClick={() => {
              dispatch(clearCart());
              setShowQR(false);
              toast.error("Cart cleared successfully!");
            }}
          >
            Clear Cart
          </button>

        </div>

      </div>

      {/* UPI QR Code Payment */}

      {showQR && cartItems.length > 0 && (

        <div className="qr-container">

          <h2>Scan & Pay 💳</h2>

          <h3>Scan UPI QR to Pay ₹{total.toFixed(2)}</h3>

          <div className="qr-code">
            <QRCode
              value={upiLink}
              size={220}
            />
          </div>

          <p>UPI ID: YOUR_UPI_ID</p>

          <p>
            Scan using Google Pay / PhonePe / Paytm
          </p>

          <button
            className="checkout-btn"
            onClick={() => setShowQR(false)}
          >
            Close QR Code
          </button>

        </div>

      )}

    </div>
  );
}

export default Cart;
