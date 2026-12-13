import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Smart Watch", price: 1499 },
  { id: 2, name: "Headphones", price: 999 },
  { id: 3, name: "Shoes", price: 1999 },
  { id: 4, name: "T-Shirt", price: 499 },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <nav className="navbar">
        <h2>ShopEasy</h2>
        <div className="menu">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <button>Cart ({cart.length}) - ₹{total}</button>
      </nav>

      <section className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Find Your Favorite Products</p>
        <button>Shop Now</button>
      </section>

      <h2 className="heading">Our Product</h2>
      <div className="Products">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>Price: ₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add To Cart</button>
          </div>
        ))}
      </div>

      <h2 className="heading">Your Cart 🛒</h2>
      <div className="cart-box">
        {cart.length === 0 ? (
          <p style={{ textAlign: "center" }}>Cart Khali Hai, Kuch Add Karo</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <span>{item.name} - ₹{item.price}</span>
                <button onClick={() => removeFromCart(index)}>Remove ❌</button>
              </div>
            ))}
            <h3 style={{ textAlign: "center", marginTop: "15px" }}>
              Total: ₹{total}
            </h3>
            <div style={{ textAlign: "center", marginTop: "10px" }}>
              <button className="checkout-btn">Checkout Karo</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;