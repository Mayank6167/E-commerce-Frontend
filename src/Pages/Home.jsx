import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowUpRight, FiGrid, FiShoppingBag, FiTruck } from 'react-icons/fi'
import categories from '../components/categories'
import { dummydata } from '../components/dummydata'
import ProductCard from '../components/ProductCard'

const featured = ['olive-headphones', 'canvas-tote', 'face-serum', 'ceramic-mug']
  .map(id => dummydata.find(product => product.id === id))

export default function Home({ onAdd }) {
  return (
    <div className="shell home">
      <section className="hero">
        <img className="hero-art" src={import.meta.env.BASE_URL + 'images/blackbird-hero.jpg'} alt="" fetchPriority="high" />
        <div className="hero-copy">
          <p className="eyebrow hero-label"><span /> THE EVERYDAY EDIT</p>
          <h1>Make every day<br /> <em>a little better.</em></h1>
          <p>Find your next favorite, from the first coffee to the last track of the day.</p>
          <Link className="button hero-button" to="/shop">Shop the collection <FiArrowRight /></Link>
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading">
          <div><p className="eyebrow">THE COLLECTIONS</p><h2>Shop by category</h2></div>
          <Link className="text-link" to="/shop">Explore all <FiArrowUpRight /></Link>
        </div>
        <div className="category-grid">
          {categories.map(category => (
            <Link key={category.name} className="category-card" to={'/shop?category=' + encodeURIComponent(category.name)}>
              <img src={category.image} alt="" loading="lazy" width="384" height="384" />
              <div><span><h3>{category.name}</h3><small>{category.count} products</small></span><FiArrowUpRight aria-hidden="true" /></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section featured">
        <div className="section-heading">
          <div><p className="eyebrow">PICKED BY BLACKBIRD</p><h2>The everyday shortlist</h2></div>
          <Link className="text-link" to="/shop">Shop all products <FiArrowUpRight /></Link>
        </div>
        <div className="product-grid">{featured.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>
      </section>
      <div className="perks">
        <span><FiTruck /> Free delivery over ₹2,999</span>
        <span><FiGrid /> {dummydata.length} finds across five collections</span>
        <span><FiShoppingBag /> Your bag saves as you shop</span>
      </div>
    </div>
  )
}
