import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheckCircle, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi'
import { dummydata } from '../components/dummydata'
import { money } from '../components/money'

export default function Cart({ cart, onChange, onPlaceOrder }) {
  const [orderPlaced, setOrderPlaced] = useState(false)
  const items = dummydata.filter(product => cart[product.id])
  const subtotal = items.reduce((sum, product) => sum + product.price * cart[product.id], 0)
  const delivery = subtotal > 2999 ? 0 : 99

  function placeOrder() {
    setOrderPlaced(true)
    onPlaceOrder()
  }

  return (
    <section className="shell page">
      <p className="eyebrow">YOUR BLACKBIRD FINDS</p>
      <h1>Shopping bag</h1>
      <div role="status">
        {orderPlaced && (
          <section className="empty order-confirmation">
            <FiCheckCircle aria-hidden="true" />
            <h2>Order placed!</h2>
            <p>Your shopping bag is now empty.</p>
            <Link className="button" to="/shop">Continue shopping <FiArrowRight aria-hidden="true" /></Link>
          </section>
        )}
      </div>
      {!items.length ? !orderPlaced && <div className="empty"><FiShoppingBag /><h2>Your bag is empty</h2><Link className="button" to="/shop">Explore the shop <FiArrowRight /></Link></div> :
        <div className="cart-layout">
          <div className="cart-items">{items.map(product => <article className="cart-item" key={product.id}>
            <div className="cart-product"><img src={product.image} alt="" width="72" height="72" /><div><p className="eyebrow">{product.category}</p><h2>{product.name}</h2><p className="muted">{product.variant} · {money(product.price)} each</p></div></div>
            <div className="quantity">
              <button aria-label={'Decrease quantity of ' + product.name} onClick={() => onChange(product.id, -1)}><FiMinus /></button>
              <span>{cart[product.id]}</span>
              <button aria-label={'Increase quantity of ' + product.name} onClick={() => onChange(product.id, 1)}><FiPlus /></button>
            </div>
            <strong>{money(product.price * cart[product.id])}</strong>
          </article>)}</div>
          <aside className="summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
            <div><span>Delivery</span><strong>{delivery ? money(delivery) : 'Free'}</strong></div>
            <div className="total"><span>Total</span><strong>{money(subtotal + delivery)}</strong></div>
            <button className="button" type="button" onClick={placeOrder}>Place order <FiArrowRight aria-hidden="true" /></button>
          </aside>
        </div>}
    </section>
  )
}


