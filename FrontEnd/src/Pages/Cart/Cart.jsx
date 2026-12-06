import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './Cart.css'

const initialItems = [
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
  {
    id: 3,
    title: 'Dune',
    author: 'Frank Herbert',
    price: 492,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300',
  },
]

export default function Cart() {
  const [items, setItems] = useState(initialItems)
  const [promoCode, setPromoCode] = useState('')

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  )
  const delivery = subtotal > 0 ? 40 : 0
  const total = subtotal + delivery

  const changeQuantity = (id, change) => {
    setItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + change) }
            : item,
        ),
    )
  }

  const removeItem = (id) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
  }

  return (
    <main className="cart-page">
      <div className="cart-layout">
        <section className="cart-items-panel">
          <h1>Your Cart <span>({itemCount} items)</span></h1>

          {items.length ? (
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} className="cart-item-cover" />
                  <div className="cart-item-info">
                    <h2>{item.title}</h2>
                    <p>by {item.author}</p>
                    <strong>₹{item.price}</strong>
                  </div>
                  <div className="cart-item-actions">
                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                        <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 10H7l-1-10Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                      <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-cart">
              <h2>Your cart is empty</h2>
              <p>Browse our collection and find your next read.</p>
              <Link to="/categories">Continue Shopping</Link>
            </div>
          )}
        </section>

        {items.length > 0 && (
          <aside className="cart-summary">
            <div className="continue-block">
              <Link to="/categories">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Continue Shopping
              </Link>
            </div>

            <div className="summary-block">
              <h2>Promo Code</h2>
              <div className="promo-row">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(event) => setPromoCode(event.target.value)}
                  placeholder="Enter promo code"
                  aria-label="Promo code"
                />
                <button type="button" onClick={() => setPromoCode(promoCode.trim())}>Apply</button>
              </div>
            </div>

            <div className="summary-block totals-block">
              <div className="total-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>
              <div className="total-row">
                <span>Delivery</span>
                <strong>₹{delivery}</strong>
              </div>
              <div className="total-row grand-total">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>
              <button type="button" className="checkout-button">Proceed to Checkout</button>
            </div>
          </aside>
        )}
      </div>
    </main>
  )
}
