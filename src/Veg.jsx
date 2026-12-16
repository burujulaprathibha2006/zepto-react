
import React from "react";
import "./veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { ToastContainer ,toast} from "react-toastify";

const vegetables = [
  { name: "Tomato", price: 30, icon: "🍅", qty: "500g" },
  { name: "Potato", price: 28, icon: "🥔", qty: "1kg" },
  { name: "Onion", price: 35, icon: "🧅", qty: "1kg" },
  { name: "Carrot", price: 40, icon: "🥕", qty: "500g" },
  { name: "Broccoli", price: 55, icon: "🥦", qty: "1 piece" },
  { name: "Spinach", price: 25, icon: "🥬", qty: "1 bunch" }
];

function Veg() {
  let dispatch = useDispatch();
  return (
    <>
     <ToastContainer position= "top-right" autoClose={2000} />
    <div className="veg-page">
      <h1>Fresh Vegetables 🥦</h1>
      <p>Fresh vegetables for your healthy lifestyle.</p>

      <div className="veg-grid">
        {vegetables.map((item) => (
          <div className="veg-card" key={item.name}>
            <span>{item.icon}</span>
            <h3>{item.name}</h3>
            <p>{item.qty}</p>
            <h3>₹{item.price}</h3>
            <button onClick={() => {dispatch(addToCart(item));toast.success(`${item.name} added to cart!`);}}>  
                Add to Cart
              </button>

          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default Veg;
