import { FiPlus } from 'react-icons/fi'
import { money } from './money'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name + ' · ' + product.variant} loading="lazy" width="384" height="384" />
        <button className="icon-button" aria-label={'Add ' + product.name + ' to bag'} onClick={() => onAdd(product)}><FiPlus /></button>
      </div>
      <div className="product-body">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <div className="product-bottom"><span>{product.variant}</span><strong>{money(product.price)}</strong></div>
      </div>
    </article>
  )
}
