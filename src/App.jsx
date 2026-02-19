import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then(res => res.json())
      .then(data => {
        const filtered = data.products
          .filter(prod => prod.price >= 10)
          .sort((a, b) => a.price - b.price)
          .map((prod, index) => ({ ...prod, displayId: index + 1 }))
        setProducts(filtered)
        setLoading(false)
      })
      .catch(err => {
        console.error('Fetch error:', err)
        setLoading(false)
      })
  }, [])

  const openImage = (thumbnail) => {
    window.open(thumbnail, '_blank', 'noopener,noreferrer')
  }

  if (loading) {
    return <div className="loading">Loading products...</div>
  }

  return (
    <div className="app">
      <h1 className="table-title">PRODUCT LIST</h1>

      <div className="table-container">
        <table border="2">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price (₹)</th>
              <th>Thumbnail</th>
              <th>Rating</th>
              <th>Return Policy</th>
              <th>Discount %</th>
              <th>Shipping Info</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td data-label="ID">{prod.displayId}</td>
                <td data-label="Title">{prod.title}</td>
                <td data-label="Price" className="price">₹{prod.price}</td>
                <td data-label="Thumbnail">
                  <img
                    src={prod.thumbnail}
                    alt={prod.title}
                    width="50"
                    onClick={() => openImage(prod.thumbnail)}
                    style={{ cursor: 'pointer' }}
                  />
                </td>
                <td data-label="Rating" className="rating">
                  {prod.rating ? `${prod.rating} ⭐` : 'N/A'}
                </td>
                <td data-label="Return Policy" className="return-policy">
                  {prod.rating >= 4.3 ? '30 days free returns' : '15 days returns'}
                </td>
                <td data-label="Discount" className="discount">
                  {prod.discountPercentage ? `${prod.discountPercentage}%` : '0%'}
                </td>
                <td data-label="Shipping" className="shipping">
                  {prod.price >= 500 ? 'Free delivery' : '₹50 shipping'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
