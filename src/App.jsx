import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Get Products
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  // Add to Cart
  const addToCart = (product) => {
    const exist = cart.find(
      (item) => item.id === product.id
    );

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty + 1
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, qty: 1 }
      ]);
    }
  };

  // Increase Qty
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: item.qty + 1
            }
          : item
      )
    );
  };

  // Decrease Qty
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                qty: item.qty - 1
              }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.qty,
    0
  );

  // Total Items
  const totalItems = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>E-kart Store</h1>

      <h2>
        Cart Items: {totalItems} | Total ₹
        {totalPrice.toFixed(2)}
      </h2>

      <hr />

      {/* Products */}
      <h2>Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "15px"
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              borderRadius: "10px",
              backgroundColor:"white"
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              width="100%"
              height="180"
              style={{
                objectFit: "contain"
              }}
            />

            <h4>{item.title.slice(0,20)}</h4>
            <p>₹ {item.price}</p>

            <button
              onClick={() =>
                addToCart(item)
              }
             style={{backgroundColor:"green",width:"240px",height:"40px",borderRadius:"5px 5px"}}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <hr />

      {/* Cart */}
      <h2>Cart</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px"
        }}
      >
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid blue",
              width: "250px",
              padding: "10px",
              borderRadius: "10px"
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              width="100%"
              height="140"
              style={{
                objectFit: "contain"
              }}
            />

            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>
            <p>Qty: {item.qty}</p>

            <button
              onClick={() =>
                decreaseQty(item.id)
              }
            >
              -
            </button>

            <button
              onClick={() =>
                increaseQty(item.id)
              }
              style={{
                marginLeft: "10px"
              }}
            >
              +
            </button>

            <p>
              Sub Total ₹
              {(item.price * item.qty).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;