import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { GiHummingbird } from 'react-icons/gi'
import { FiArrowRight, FiArrowUp, FiMessageCircle } from 'react-icons/fi'
import Nav from './components/Nav'
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import Cart from './Pages/Cart'
import Contact from './Pages/Contact'
import { dummydata } from './components/dummydata'

const productIds = new Set(dummydata.map(product => product.id))
const copyrightYear = new Date().getFullYear()

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('blackbird-cart') || '{}')
    return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) => productIds.has(id) && Number.isInteger(quantity) && quantity > 0))
  } catch {
    return {}
  }
}

function ScrollToPage() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const [cart, setCart] = useState(readCart)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    try { localStorage.setItem('blackbird-cart', JSON.stringify(cart)) } catch { /* Storage can be disabled. */ }
  }, [cart])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2600)
    return () => clearTimeout(timer)
  }, [notice])

  function changeQuantity(id, amount) {
    setCart(current => {
      const next = { ...current }
      const quantity = (next[id] || 0) + amount
      if (quantity > 0) next[id] = quantity
      else delete next[id]
      return next
    })
  }

  function addProduct(product) {
    changeQuantity(product.id, 1)
    setNotice(product.name + ' added to your bag.')
  }

  return (
    <BrowserRouter>
      <ScrollToPage />
      <Nav count={Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)} />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home onAdd={addProduct} />} />
          <Route path="/shop" element={<Shop onAdd={addProduct} />} />
          <Route path="/cart" element={<Cart cart={cart} onChange={changeQuantity} onPlaceOrder={() => setCart({})} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="shell page empty"><h1>Page not found</h1><Link className="button" to="/">Back to home</Link></section>} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="shell footer-inner">
          <div className="footer-main">
            <div className="footer-brand">
              <Link className="brand" to="/"><GiHummingbird aria-hidden="true" /> Blackbird<span>.</span></Link>
              <p>Good finds for everyday life.</p>
            </div>
            <nav className="footer-nav" aria-labelledby="footer-shop-heading">
              <h2 id="footer-shop-heading">Explore</h2>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop</Link></li>
                <li><Link to="/cart">Shopping bag</Link></li>
              </ul>
            </nav>
            <Link className="footer-support" to="/contact">
              <span className="footer-support-icon"><FiMessageCircle aria-hidden="true" /></span>
              <span>
                <strong>Contact us</strong>
                <span>Product, delivery, and order questions</span>
              </span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="footer-bottom">
            <p>© {copyrightYear} Blackbird</p>
            <button type="button" onClick={() => window.scrollTo(0, 0)}>
              Back to top <FiArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
      <div className={notice ? 'toast visible' : 'toast'} role="status">{notice}</div>
    </BrowserRouter>
  )
}

