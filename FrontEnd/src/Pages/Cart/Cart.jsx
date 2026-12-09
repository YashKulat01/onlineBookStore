import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { api, getErrorMessage, getImageUrl } from '../../api'
import { useToast } from '../../ToastContext'
import './Cart.css'

function mapCartItems(cart) {
  return (cart?.items || []).map((item) => ({
    bookId: item.book?.bookId ?? item.bookId,
    title: item.book?.bookTitle ?? item.bookName ?? 'Book',
    author: item.book?.bookAuthor ?? '',
    price: Number(item.book?.bookPrice ?? item.price ?? 0),
    quantity: Number(item.quantity ?? 1),
    image: getImageUrl(item.book?.bookImage),
  }))
}

export default function Cart() {
  const { user } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyBookId, setBusyBookId] = useState(null)

  const loadCart = useCallback(async () => {
    if (!user) {
      setItems([])
      setLoading(false)
      return false
    }
    try {
      const { data } = await api.get(`/cart/get_cart/${user.id}`)
      setItems(mapCartItems(data))
      return true
    } catch (requestError) {
      showToast(getErrorMessage(requestError, 'Could not load your cart.'), 'error')
      return false
    } finally {
      setLoading(false)
    }
  }, [showToast, user])

  useEffect(() => { loadCart() }, [loadCart])

  const updateQuantity = async (item, quantity) => {
    if (!user) {
      navigate('/login')
      return
    }
    setBusyBookId(item.bookId)
    try {
      if (quantity < 1) {
        await api.delete('/cart/remove_item', { params: { userId: user.id, bookId: item.bookId } })
      } else {
        await api.put('/cart/update_quantity', null, {
          params: { userId: user.id, bookId: item.bookId, quantity },
        })
      }
      if (await loadCart()) {
        showToast(quantity < 1 ? 'Removed from cart.' : 'Cart updated.')
      }
    } catch (requestError) {
      showToast(getErrorMessage(requestError, 'Could not update your cart.'), 'error')
    } finally {
      setBusyBookId(null)
    }
  }

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const delivery = subtotal ? 2 : 0

  return (
    <main className="cart-page">
      <div className="cart-layout">
        <section className="cart-items-panel">
          <h1>Your Cart <span>({itemCount} items)</span></h1>
          {loading ? <p role="status">Loading your cart...</p> : !user ? (
            <div className="empty-cart">
              <h2>Sign in to view your cart</h2>
              <p>Your cart is linked to your account.</p>
              <Link to="/login">Sign In</Link>
            </div>
          ) : items.length ? (
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.bookId}>
                  {item.image && <img src={item.image} alt={item.title} className="cart-item-cover" />}
                  <div className="cart-item-info">
                    <h2>{item.title}</h2><p>{item.author && `by ${item.author}`}</p><strong>₹{item.price.toFixed(2)}</strong>
                  </div>
                  <div className="cart-item-actions">
                    <button type="button" className="remove-item" onClick={() => updateQuantity(item, 0)} disabled={busyBookId !== null} aria-label={`Remove ${item.title}`}>
                      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 10H7l-1-10Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                    </button>
                    <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                      <button type="button" onClick={() => updateQuantity(item, item.quantity - 1)} disabled={busyBookId !== null} aria-label="Decrease quantity">−</button>
                      <span>{busyBookId === item.bookId ? '…' : item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item, item.quantity + 1)} disabled={busyBookId !== null} aria-label="Increase quantity">+</button>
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

        {user && items.length > 0 && (
          <aside className="cart-summary">
            <div className="continue-block"><Link to="/categories">‹ Continue Shopping</Link></div>
            <div className="summary-block totals-block">
              <div className="total-row"><span>Subtotal</span><strong>₹{subtotal.toFixed(2)}</strong></div>
              <div className="total-row"><span>Delivery</span><strong>₹{delivery.toFixed(2)}</strong></div>
              <div className="total-row grand-total"><span>Total</span><strong>₹{(subtotal + delivery).toFixed(2)}</strong></div>
              <Link to="/checkout" className="checkout-button">Proceed to Checkout</Link>
            </div>
          </aside>
        )}
      </div>
    </main>
  )
}
