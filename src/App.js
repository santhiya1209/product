import React, { useState } from "react";
import "./App.css";
import productsData from "./products";

function App() {
  const [products] = useState(productsData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", "Electronics", "Fashion", "Home & Kitchen"];

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.title} added to cart!`);
  };

  const filteredProducts = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>🛒 QuirkyCart</h1>
        <div className="cart-info">Cart: {cart.length}</div>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div key={p.id} className="product-card">
              <img src={p.image} alt={p.title} />
              <h3>{p.title}</h3>
              <p className="price">${p.price}</p>
              <p className="category">{p.category}</p>
              <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
            </div>
          ))
        ) : (
          <p className="no-product">No products found!</p>
        )}
      </div>
    </div>
  );
}

export default App;
