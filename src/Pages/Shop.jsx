import { Link, useSearchParams } from 'react-router-dom'
import categories from '../components/categories'
import { dummydata } from '../components/dummydata'
import ProductCard from '../components/ProductCard'

export default function Shop({ onAdd }) {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const query = params.get('q') || ''
  const sort = params.get('sort') || ''
  const matches = dummydata.filter(product =>
    (!category || product.category === category) &&
    (product.name + ' ' + product.category + ' ' + product.variant).toLowerCase().includes(query.trim().toLowerCase())
  )
  if (sort === 'low') matches.sort((a, b) => a.price - b.price)
  if (sort === 'high') matches.sort((a, b) => b.price - a.price)

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <section className="shell page">
      <p className="eyebrow">THE BLACKBIRD COLLECTION</p>
      <h1>Shop the collection</h1>
      <p className="muted">Explore everyday favorites across five categories.</p>
      <div className="shop-controls">
        <div className="filters" aria-label="Product categories">
          <button aria-pressed={!category} onClick={() => update('category', '')}>All products</button>
          {categories.map(item => <button key={item.name} aria-pressed={category === item.name} onClick={() => update('category', item.name)}>{item.name}</button>)}
        </div>
        <select aria-label="Sort products" value={sort} onChange={event => update('sort', event.target.value)}>
          <option value="">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      <div className="results" aria-live="polite">{matches.length} {matches.length === 1 ? 'product' : 'products'}{query && <> for “{query}” <button className="inline-button" onClick={() => update('q', '')}>Clear search</button></>}</div>
      {matches.length ? <div className="product-grid">{matches.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> :
        <div className="empty"><h2>No products found</h2><Link className="button" to="/shop">Browse all products</Link></div>}
    </section>
  )
}

