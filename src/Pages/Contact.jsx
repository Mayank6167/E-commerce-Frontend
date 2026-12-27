import { useLocation } from 'react-router-dom'
import { FiSend } from 'react-icons/fi'

const supportEmail = 'mayankraj0913@gmail.com'
const recipient = import.meta.env.VITE_CONTACT_FORM_RECIPIENT?.trim() || supportEmail

export default function Contact() {
  const { state, key, pathname } = useLocation()
  const formUrl = new URL(pathname, window.location.origin).href

  return (
    <section className="shell page">
      <p className="eyebrow">BLACKBIRD SUPPORT</p>
      <h1>How can we help?</h1>
      <p className="muted">Get in touch about a product, delivery, or your shopping bag.</p>
      <div className="contact-layout">
        <form className="stack-form contact-form" key={key} action={'https://formsubmit.co/' + recipient} method="post">
          <h2>Send us a message</h2>
          <input type="hidden" name="_url" value={formUrl} />
          <input type="hidden" name="_subject" value="New message from Blackbird" />
          <label>Your name<input name="name" autoComplete="name" maxLength={120} required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label>Message<textarea name="message" rows={6} maxLength={5000} defaultValue={state?.message || ''} required /></label>
          <button className="button">Send message <FiSend aria-hidden="true" /></button>
        </form>
        <aside className="contact-faq">
          <p className="muted contact-email">You can also <a href={'mailto:' + supportEmail}>email Blackbird directly</a>.</p>
          <h2>Common questions</h2>
          <div className="faq">
            <details><summary>How much does delivery cost?</summary><p>Delivery is ₹99 and is free on orders over ₹2,999.</p></details>
            <details><summary>How do I change quantities in my bag?</summary><p>Use the plus and minus buttons in your shopping bag. Reducing the quantity to zero removes the item.</p></details>
            <details><summary>How do I place an order?</summary><p>Choose “Place order” in your shopping bag to see the demo confirmation.</p></details>
          </div>
        </aside>
      </div>
    </section>
  )
}
