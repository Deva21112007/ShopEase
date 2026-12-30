
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Products from './pages/Products'

function Home() {
  return (
    <div className="home">
      <h1>Welcome to ShopEase! 🛍️</h1>
      <p>Discover amazing products at amazing prices.</p>
      <Link to="/products" className="shop-btn">
        Shop Now
      </Link>

      <section>
        <h2>Why Choose ShopEase?</h2>
        <p>🚚 Fast Delivery</p>
        <p>⭐ Quality Products</p>
        <p>🔒 Secure Shopping</p>
      </section>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
