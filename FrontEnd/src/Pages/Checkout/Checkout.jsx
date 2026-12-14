import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { api, getErrorMessage, getImageUrl } from '../../api'
import { useToast } from '../../ToastContext'
import './Checkout.css'

const verificationStorageKey = 'booknext-razorpay-verification'

function clearSavedVerification() {
  try {
    sessionStorage.removeItem(verificationStorageKey)
  } catch {
    return
  }
}

function readSavedVerification() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(verificationStorageKey) || 'null')
    if (Number.isInteger(saved?.orderId) && Number.isInteger(saved?.userId)
      && saved.proof?.razorpay_payment_id
      && saved.proof?.razorpay_order_id
      && saved.proof?.razorpay_signature) return saved
  } catch {
    clearSavedVerification()
  }
  return null
}

function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      script.remove()
      reject(new Error('Could not load the Razorpay checkout script.'))
    }
    document.body.appendChild(script)
  })
}

function orderMatchesCart(order, cartItems) {
  const orderItems = order?.orderItems
  if (!Array.isArray(orderItems) || orderItems.length !== cartItems.length) return false
  return orderItems.every((orderItem) => cartItems.some((cartItem) =>
    Number(orderItem.bookId) === Number(cartItem.id)
    && Number(orderItem.quantity) === cartItem.quantity))
}

export default function Checkout() {
  const { user } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [error, setError] = useState('')
  const [pendingOrder, setPendingOrder] = useState(null)
  const [verificationProof, setVerificationProof] = useState(readSavedVerification)
  const [cancelNeedsRetry, setCancelNeedsRetry] = useState(false)
  const hasCurrentVerification = verificationProof && user
    && Number(verificationProof.userId) === Number(user.id)

  useEffect(() => {
    if (user && verificationProof && Number(verificationProof.userId) !== Number(user.id)) {
      clearSavedVerification()
      setVerificationProof(null)
    }
  }, [user, verificationProof])

  const loadCart = useCallback(async () => {
    if (!user) {
      setItems([])
      setPendingOrder(null)
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get(`/cart/get_cart/${user.id}`)
      setItems((data.items || []).map((item) => ({
        id: item.book?.bookId ?? item.bookId,
        title: item.book?.bookTitle ?? item.bookName ?? 'Book',
        author: item.book?.bookAuthor ?? '',
        price: Number(item.book?.bookPrice ?? item.price ?? 0),
        quantity: Number(item.quantity ?? 0),
        image: getImageUrl(item.book?.bookImage),
      })))
      const { data: orders } = await api.get(`/orders/get_orders/${user.id}`)
      const pending = Array.isArray(orders)
        ? orders
          .filter((order) => order.orderStatus === 'PENDING_PAYMENT')
          .sort((first, second) => new Date(second.orderDate || 0) - new Date(first.orderDate || 0))[0] || null
        : null
      setPendingOrder(pending || null)
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not load your cart.'))
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { loadCart() }, [loadCart])

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = items.length ? 2 : 0

  const cancelPendingOrder = async (orderId) => {
    try {
      await api.post('/razorpay/fail', { internalOrderId: String(orderId) })
      return ''
    } catch (requestError) {
      return getErrorMessage(requestError, 'The pending order could not be cancelled.')
    }
  }

  const verifyPayment = async (proof, orderId) => {
    setPlacingOrder(true)
    const savedVerification = { proof, orderId, userId: Number(user.id) }
    setVerificationProof(savedVerification)
    let storageError = ''
    try {
      sessionStorage.setItem(verificationStorageKey, JSON.stringify(savedVerification))
    } catch {
      storageError = ' Keep this tab open while payment verification is retried.'
    }
    setError(storageError)
    try {
      await api.post('/razorpay/verify', {
        paymentId: proof.razorpay_payment_id,
        orderId: proof.razorpay_order_id,
        signature: proof.razorpay_signature,
        internalOrderId: String(orderId),
      })
      clearSavedVerification()
      setVerificationProof(null)
      setPendingOrder(null)
      setCancelNeedsRetry(false)
      showToast(`ORder completed !!`)
      navigate('/orders')
    } catch (requestError) {
      let cancelMessage = ''
      if (requestError.response?.status === 400) {
        cancelMessage = await cancelPendingOrder(orderId)
        clearSavedVerification()
        setPendingOrder(cancelMessage ? { id: orderId } : null)
        setCancelNeedsRetry(Boolean(cancelMessage))
        setVerificationProof(null)
      } else {
        setVerificationProof(savedVerification)
        setPendingOrder((current) => current || { id: orderId })
      }
      setError(`Payment confirmation could not be completed: ${getErrorMessage(requestError, 'Please retry verification before paying again.')}${cancelMessage ? ` ${cancelMessage}` : ''}${storageError}`)
    } finally {
      setPlacingOrder(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!user) {
      navigate('/login', { state: { message: 'Sign in before placing your order.' } })
      return
    }
    if (loading || placingOrder || hasCurrentVerification || cancelNeedsRetry || !items.length) return

    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const phone = String(values.phone || '').trim()
    const zipCodeValue = String(values.zipCode || '').trim()
    const zipCode = Number(zipCodeValue)
    const requiredAddressFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'country']
    if (requiredAddressFields.some((field) => !String(values[field] || '').trim())
      || !/^\d{10}$/.test(phone)
      || !/^\d{6,10}$/.test(zipCodeValue)
      || !Number.isSafeInteger(zipCode)
      || zipCode < 1
      || zipCode > 2147483647) {
      setError('Enter a complete shipping address with a 10-digit phone number and valid postal code.')
      return
    }
    if (items.some((item) => !Number.isInteger(Number(item.id)) || Number(item.id) < 1
      || !Number.isInteger(item.quantity) || item.quantity < 1
      || !Number.isFinite(item.price) || item.price <= 0)) {
      setError('Your cart contains an invalid book or quantity. Please update your cart before checkout.')
      return
    }

    setError('')
    setCancelNeedsRetry(false)
    setPlacingOrder(true)
    let order
    try {
      const { data } = await api.post(`/orders/place/${user.id}`)
      if (!Number.isInteger(data.id) || !Number.isFinite(Number(data.totalAmount)) || Number(data.totalAmount) <= 0) {
        throw new Error('The server returned an invalid order. Please contact support before retrying.')
      }
      order = data
      if (!orderMatchesCart(order, items)) {
        const cancelError = await cancelPendingOrder(order.id)
        setPendingOrder(cancelError ? order : null)
        setCancelNeedsRetry(Boolean(cancelError))
        setError(`The pending order no longer matches your cart. ${cancelError || 'It was cancelled; submit again to order the current cart.'}`)
        setPlacingOrder(false)
        return
      }
      setPendingOrder(order)
      setCancelNeedsRetry(false)
      const expectedCartAmount = Math.round((subtotal + delivery) * 100)
      if (Math.round(Number(order.totalAmount) * 100) !== expectedCartAmount) {
        throw new Error('The catalogue price changed. Your cart was kept; refresh it and check the new total.')
      }

      try {
        await api.post(`/address/add/${order.id}`, {
          firstName: String(values.firstName).trim(),
          lastName: String(values.lastName).trim(),
          email: String(values.email).trim(),
          phone: Number(phone),
          street: String(values.street).trim(),
          city: String(values.city).trim(),
          state: String(values.state).trim(),
          zipCode,
          country: String(values.country),
        })
      } catch (addressError) {
        const cancelError = await cancelPendingOrder(order.id)
        setPendingOrder(cancelError ? order : null)
        setCancelNeedsRetry(Boolean(cancelError))
        setError(`Could not save your shipping address: ${getErrorMessage(addressError, 'Please check the address and retry.')}${cancelError ? ` ${cancelError}` : ''}`)
        setPlacingOrder(false)
        return
      }

      const { data: payment } = await api.post(`/razorpay/create/${order.id}`)
      const expectedAmount = Math.round(Number(order.totalAmount) * 100)
      if (!payment.id || !payment.key?.startsWith('rzp_test_')) {
        throw new Error('Razorpay test credentials are not configured on the backend.')
      }
      if (payment.currency !== 'INR' || Number(payment.amount) !== expectedAmount || expectedAmount < 1) {
        throw new Error('The payment amount did not match the order total. No payment was started.')
      }

      await loadRazorpayScript()
      if (!window.Razorpay) throw new Error('Razorpay checkout did not initialize.')

      let paymentHandled = false
      const failCheckout = async (reason) => {
        if (paymentHandled) return
        paymentHandled = true
        const cancelError = await cancelPendingOrder(order.id)
        clearSavedVerification()
        setPendingOrder(cancelError ? order : null)
        setCancelNeedsRetry(Boolean(cancelError))
        setVerificationProof(null)
        setError(`${reason}${cancelError ? ` ${cancelError}` : ''}`)
        setPlacingOrder(false)
      }

      const checkout = new window.Razorpay({
        key: payment.key,
        amount: Number(payment.amount),
        currency: payment.currency,
        order_id: payment.id,
        name: 'BookNext',
        description: `Payment for order #${order.id}`,
        prefill: {
          name: user.name || '',
          email: String(values.email).trim(),
          contact: phone,
        },
        theme: { color: '#08775b' },
        modal: {
          ondismiss: () => { void failCheckout('Payment was cancelled. Your cart is unchanged.') },
        },
        handler: (proof) => {
          if (!proof.razorpay_payment_id || !proof.razorpay_order_id || !proof.razorpay_signature
            || proof.razorpay_order_id !== payment.id) {
            void failCheckout('Razorpay returned incomplete payment details.')
            return
          }
          paymentHandled = true
          void verifyPayment(proof, order.id)
        },
      })
      checkout.on('payment.failed', (failure) => {
        void failCheckout(failure.error?.description || 'Payment failed. Your cart is unchanged.')
      })
      checkout.open()
    } catch (requestError) {
      const cancelError = order ? await cancelPendingOrder(order.id) : ''
      setPendingOrder(cancelError ? order : null)
      setCancelNeedsRetry(Boolean(cancelError))
      setError(`${getErrorMessage(requestError, 'Could not start checkout.')}${cancelError ? ` ${cancelError}` : ''}`)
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
          {hasCurrentVerification && (
            <button type="button" className="place-order-button verification-retry" onClick={() => verifyPayment(verificationProof.proof, verificationProof.orderId)} disabled={placingOrder}>
              Retry payment verification
            </button>
          )}
          {!verificationProof && pendingOrder && cancelNeedsRetry && !placingOrder && (
            <button type="button" className="place-order-button verification-retry" onClick={async () => {
              const cancelError = await cancelPendingOrder(pendingOrder.id)
              if (cancelError) setError(cancelError)
              else {
                setPendingOrder(null)
                setCancelNeedsRetry(false)
                setError('')
              }
            }}>
              Retry cancelling pending order
            </button>
          )}
          {loading ? <p role="status">Loading your cart...</p> : items.length === 0 ? (
            <div className="empty-cart"><h2>Your cart is empty</h2><p>Add books before checkout.</p><Link to="/categories">Browse books</Link></div>
          ) : (
            <div className="checkout-section">
              <h2>Shipping Address</h2>
              <div className="form-grid">
                <label><span>First Name</span><input name="firstName" required minLength="2" maxLength="80" pattern=".*\S.*" title="Enter a first name with at least one non-space character." autoComplete="given-name" /></label>
                <label><span>Last Name</span><input name="lastName" required minLength="2" maxLength="80" pattern=".*\S.*" title="Enter a last name with at least one non-space character." autoComplete="family-name" /></label>
                <label><span>Email</span><input name="email" type="email" required maxLength="254" defaultValue={user.email || ''} autoComplete="email" /></label>
                <label><span>Phone</span><input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" title="Enter a 10-digit phone number." required autoComplete="tel" /></label>
                <label className="full-field"><span>Street</span><input name="street" required maxLength="200" pattern=".*\S.*" title="Enter a street address with at least one non-space character." autoComplete="street-address" /></label>
                <label><span>City</span><input name="city" required maxLength="100" pattern=".*\S.*" title="Enter a city with at least one non-space character." autoComplete="address-level2" /></label>
                <label><span>State</span><input name="state" required maxLength="100" pattern=".*\S.*" title="Enter a state with at least one non-space character." autoComplete="address-level1" /></label>
                <label><span>Zipcode</span><input name="zipCode" type="text" inputMode="numeric" pattern="[0-9]{6,10}" maxLength="10" title="Enter a 6 to 10 digit postal code." required autoComplete="postal-code" /></label>
                <label><span>Country</span><input name="country" type="text" required maxLength="80" pattern=".*\S.*" title="Enter a country with at least one non-space character." autoComplete="country-name" /></label>
              </div>
            </div>
          )}
          {pendingOrder && <p role="status">Order #{pendingOrder.id} is awaiting payment confirmation.</p>}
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
            <p className="payment-test-note">Secure Razorpay test-mode payment.</p>
            <button type="submit" className="place-order-button" disabled={placingOrder || loading || Boolean(hasCurrentVerification) || cancelNeedsRetry}>
              {placingOrder ? 'Waiting for payment...' : pendingOrder ? 'Continue to payment' : 'Pay with Razorpay'}
            </button>
          </aside>
        )}
      </form>
    </main>
  )
}
