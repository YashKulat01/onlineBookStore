import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Checkout.css'

const orderItems = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 299,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300',
  },
  {
    id: 2,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    price: 349,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300',
  },
]

export default function Checkout() {
  const [deliveryType, setDeliveryType] = useState('standard')
  const subtotal = orderItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const delivery = deliveryType === 'express' ? 100 : 40
  const total = subtotal + delivery

  return (
    <main className="checkout-page">
      <div className="checkout-layout">
        <section className="checkout-main">
          <div className="checkout-heading">
            <Link to="/cart" aria-label="Back to cart">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <h1>Checkout</h1>
          </div>

          <div className="checkout-section">
            <h2>Shipping Address</h2>
            <div className="form-grid">
              <label>
                <span>First Name</span>
                <input type="text" placeholder="John" />
              </label>
              <label>
                <span>Last Name</span>
                <input type="text" placeholder="Doe" />
              </label>
              <label>
                <span>Email</span>
                <input type="email" placeholder="john.doe@example.com" />
              </label>
              <label>
                <span>Phone</span>
                <input type="tel" placeholder="+91 98765 43210" />
              </label>
              <label className="full-field">
                <span>Street</span>
                <input type="text" placeholder="House number, street, landmark" />
              </label>
              <label>
                <span>City</span>
                <input type="text" placeholder="Mumbai" />
              </label>
              <label>
                <span>State</span>
                <input type="text" placeholder="Maharashtra" />
              </label>
              <label>
                <span>Zipcode</span>
                <input type="text" inputMode="numeric" placeholder="400001" />
              </label>
              <label>
                <span>Country</span>
                <select defaultValue="India">
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                </select>
              </label>
            </div>
          </div>

          <div className="checkout-section delivery-section">
            <h2>Delivery Method</h2>
            <label className={`delivery-option ${deliveryType === 'standard' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="delivery"
                value="standard"
                checked={deliveryType === 'standard'}
                onChange={(event) => setDeliveryType(event.target.value)}
              />
              <span className="radio-mark" />
              <span className="delivery-copy">
                <strong>Standard Delivery</strong>
                <small>3-5 business days</small>
              </span>
              <strong className="delivery-price">₹40</strong>
            </label>
            <label className={`delivery-option ${deliveryType === 'express' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="delivery"
                value="express"
                checked={deliveryType === 'express'}
                onChange={(event) => setDeliveryType(event.target.value)}
              />
              <span className="radio-mark" />
              <span className="delivery-copy">
                <strong>Express Delivery</strong>
                <small>1-2 business days</small>
              </span>
              <strong className="delivery-price">₹100</strong>
            </label>
          </div>
        </section>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>
          <div className="order-items">
            {orderItems.map((item) => (
              <article className="order-item" key={item.id}>
                <div className="order-cover-wrap">
                  <img src={item.image} alt={item.title} />
                  <span>{item.quantity}</span>
                </div>
                <div className="order-item-copy">
                  <strong>{item.title}</strong>
                  <small>by {item.author}</small>
                </div>
                <strong className="order-item-price">₹{item.price * item.quantity}</strong>
              </article>
            ))}
          </div>

          <div className="checkout-totals">
            <div>
              <span>Subtotal</span>
              <strong>₹{subtotal}</strong>
            </div>
            <div>
              <span>Delivery</span>
              <strong>₹{delivery}</strong>
            </div>
            <div className="checkout-total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
          </div>

          <button type="button" className="place-order-button">Place Order</button>
        </aside>
      </div>
    </main>
  )
}
