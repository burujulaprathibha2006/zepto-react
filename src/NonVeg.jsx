
import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer,toast } from "react-toastify";

const products = [
  { name: "Chicken Curry Cut", price: 145, icon: "🍗", qty: "500g" },
  { name: "Chicken Boneless", price: 190, icon: "🍖", qty: "500g" },
  { name: "Farm Eggs", price: 72, icon: "🥚", qty: "6 pieces" },
  { name: "Fresh Fish", price: 160, icon: "🐟", qty: "250g" },
  { name: "Chicken Wings", price: 155, icon: "🍗", qty: "500g" },
  { name: "Brown Eggs", price: 85, icon: "🥚", qty: "6 pieces" }
];

function NonVeg() {
  let dispatch = useDispatch();
  return (
    <> 
    <ToastContainer position="top-right" autoClose={5000} />
    <div className="nonveg-page">
      <h1>Fresh Non-Veg 🍗</h1>
      <p>Quality meat, fish and eggs.</p>

      <div className="nonveg-grid">
        {products.map((item) => (
          <div className="nonveg-card" key={item.name}>
            <span>{item.icon}</span>
            <h3>{item.name}</h3>
            <p>{item.qty}</p>
            <h3>₹{item.price}</h3>

            <button onClick={() => {dispatch(addToCart(item));toast.success(`Product ${item.name} added to cart successfully!`);}}>  
                Add to Cart
              </button>

          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default NonVeg;
