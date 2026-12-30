
import { useState } from 'react'
import { useCart } from '../CartContext'
import './Products.css'

function Products() {
  const { cart, addToCart, removeFromCart } = useCart()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 1499, category: 'Electronics', image: '🎧' },
    { id: 2, name: 'Smart Watch', price: 1999, category: 'Electronics', image: '⌚' },
    { id: 3, name: 'Stylish Handbag', price: 1299, category: 'Fashion', image: '👜' },
    { id: 4, name: 'Running Shoes', price: 1799, category: 'Fashion', image: '👟' },
    { id: 5, name: 'Sunglasses', price: 799, category: 'Accessories', image: '🕶️' },
    { id: 6, name: 'Backpack', price: 999, category: 'Accessories', image: '🎒' }
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || product.category === category
    return matchesSearch && matchesCategory
  })

  return (
    <div className="products-page">
      <h1>Our Products 🛍️</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="category-select"
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Accessories">Accessories</option>
      </select>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">{product.image}</div>
            <h2>{product.name}</h2>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <section className="cart-section">
        <h2>🛒 Shopping Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty!</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <span>{item.image} {item.name}</span>
              <span>₹{item.price} × {item.quantity}</span>
              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default Products
