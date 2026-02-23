import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.products
          .filter((prod) => prod.price >= 10)
          .sort((a, b) => a.price - b.price)
          .map((prod, index) => ({
            ...prod,
            displayId: index + 1,
          }));

        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const openImage = (thumbnail) => {
    window.open(thumbnail, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="app">
      <h1 className="page-title">PRODUCT LIST</h1>

      <div className="card-container">
        {products.map((prod) => (
          <div className="product-card" key={prod.id}>
            <div className="card-id">#{prod.displayId}</div>

            <img
              src={prod.thumbnail}
              alt={prod.title}
              onClick={() => openImage(prod.thumbnail)}
            />

            <h3>{prod.title}</h3>

            <p className="price">₹{prod.price}</p>

            <p className="rating">
              {prod.rating ? `${prod.rating} ⭐` : "N/A"}
            </p>

            <p className="return-policy">
              {prod.rating >= 4.3
                ? "30 days free returns"
                : "15 days returns"}
            </p>

            <p className="discount">
              {prod.discountPercentage
                ? `${prod.discountPercentage}% OFF`
                : "0%"}
            </p>

            <p className="shipping">
              {prod.price >= 500
                ? "Free delivery"
                : "₹50 shipping"}
            </p>

            <button className="cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;