import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { api, getErrorMessage, getImageUrl } from '../../api'
import './Checkout.css'

export default function Checkout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [error, setError] = useState('')
  const [placedOrderId, setPlacedOrderId] = useState(null)

  const loadCart = useCallback(async () => {
    if (!user) {
      setLoading(false)
      return
    }
    try {
      const { data } = await api.get(`/cart/get_cart/${user.id}`)
      setItems((data.items || []).map((item) => ({
        id: item.book?.bookId ?? item.bookId,
        title: item.book?.bookTitle ?? item.bookName ?? 'Book',
        author: item.book?.bookAuthor ?? '',
        price: Number(item.book?.bookPrice ?? item.price ?? 0),
        quantity: Number(item.quantity || 1),
        image: getImageUrl(item.book?.bookImage),
      })))
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not load your cart.'))
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { loadCart() }, [loadCart])

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = items.length ? 2 : 0

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!user) {
      navigate('/login', { state: { message: 'Sign in before placing your order.' } })
      return
    }
    if (!items.length || placedOrderId) return
    setError('')
    setPlacingOrder(true)
    const values = Object.fromEntries(new FormData(event.currentTarget))

    try {
      const { data: order } = await api.post(`/orders/place/${user.id}`)
      setPlacedOrderId(order.id)
      try {
        await api.post(`/address/add/${order.id}`, {
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          email: values.email.trim(),
          phone: Number(values.phone),
          street: values.street.trim(),
          city: values.city.trim(),
          state: values.state.trim(),
          zipCode: Number(values.zipCode),
          country: values.country,
        })
      } catch (addressError) {
        setError(`Order #${order.id} was placed, but its shipping address could not be saved: ${getErrorMessage(addressError, 'Please contact support.')}`)
        return
      }
      navigate('/orders', { state: { message: `Order #${order.id} was placed successfully.` } })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not place your order.'))
    } finally {
      setPlacingOrder(false)
    }
  }

  if (!user) {
    return <main className="checkout-page"><div className="empty-cart"><h2>Sign in to checkout</h2><Link to="/login">Sign In</Link></div></main>
  }

  return (
    <main className="checkout-page">
      <form className="checkout-layout" onSubmit={handleSubmit}>
        <section className="checkout-main">
          <div className="checkout-heading"><Link to="/cart" aria-label="Back to cart">‹</Link><h1>Checkout</h1></div>
          {error && <p className="adminFormMessage error" role="alert">{error}</p>}
          {loading ? <p role="status">Loading your cart...</p> : items.length === 0 ? (
            <div className="empty-cart"><h2>Your cart is empty</h2><p>Add books before checkout.</p><Link to="/categories">Browse books</Link></div>
          ) : (
            <div className="checkout-section">
              <h2>Shipping Address</h2>
              <div className="form-grid">
                <label><span>First Name</span><input name="firstName" required autoComplete="given-name" /></label>
                <label><span>Last Name</span><input name="lastName" required autoComplete="family-name" /></label>
                <label><span>Email</span><input name="email" type="email" required defaultValue={user.email || ''} autoComplete="email" /></label>
                <label><span>Phone</span><input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required autoComplete="tel" /></label>
                <label className="full-field"><span>Street</span><input name="street" required autoComplete="street-address" /></label>
                <label><span>City</span><input name="city" required autoComplete="address-level2" /></label>
                <label><span>State</span><input name="state" required autoComplete="address-level1" /></label>
                <label><span>Zipcode</span><input name="zipCode" type="number" min="1" required autoComplete="postal-code" /></label>
                <label><span>Country</span><select name="country" defaultValue="India"><option>India</option><option>United States</option><option>United Kingdom</option></select></label>
              </div>
            </div>
          )}
          {placedOrderId && <Link to="/orders">View order #{placedOrderId}</Link>}
        </section>

        {!loading && items.length > 0 && (
          <aside className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="order-items">
              {items.map((item) => (
                <article className="order-item" key={item.id}>
                  <div className="order-cover-wrap">{item.image && <img src={item.image} alt={item.title} />}<span>{item.quantity}</span></div>
                  <div className="order-item-copy"><strong>{item.title}</strong><small>by {item.author}</small></div>
                  <strong className="order-item-price">₹{(item.price * item.quantity).toFixed(2)}</strong>
                </article>
              ))}
            </div>
            <div className="checkout-totals">
              <div><span>Subtotal</span><strong>₹{subtotal.toFixed(2)}</strong></div>
              <div><span>Delivery</span><strong>₹{delivery.toFixed(2)}</strong></div>
              <div className="checkout-total"><span>Total</span><strong>₹{(subtotal + delivery).toFixed(2)}</strong></div>
            </div>
            <button type="submit" className="place-order-button" disabled={placingOrder || Boolean(placedOrderId)}>
              {placingOrder ? 'Placing order...' : placedOrderId ? 'Order placed' : 'Place Order'}
            </button>
          </aside>
        )}
      </form>
    </main>
  )
}
