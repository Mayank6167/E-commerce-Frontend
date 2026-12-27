import { useState } from 'react'
import { GiHummingbird } from 'react-icons/gi'
import { FiSearch, FiShoppingBag } from 'react-icons/fi'
import { Link, NavLink, useNavigate } from 'react-router-dom'

export default function Nav({ count }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function search(event) {
    event.preventDefault()
    
    const term = query.trim()
    navigate(term ? '/shop?q=' + encodeURIComponent(term) : '/shop')
  }
  return (
    <header>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="announcement">Free delivery on orders over ₹2,999</div>
      <div className="shell header-inner">
        <Link className="brand" to="/"><GiHummingbird aria-hidden="true" /> Blackbird<span>.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/contact">Contact</NavLink>
        </nav>
        <form className="search" role="search" onSubmit={search}>
          <button aria-label="Search"><FiSearch /></button>
          <input type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={event => setQuery(event.target.value)} />
        </form>
        <Link className="bag-link" to="/cart" aria-label={'Shopping bag, ' + count + ' items'}><FiShoppingBag /><span>{count}</span></Link>
      </div>
    </header>
  )
}
