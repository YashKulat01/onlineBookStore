import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import { api, getErrorMessage } from '../../api'
import './Orders.css'

const statusNames = {
  PENDING_PAYMENT: 'Pending Payment',
  PLACED: 'Placed',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
}
const tabs = ['All Orders', ...Object.values(statusNames)]

export default function Orders() {
  const { user } = useAuth()
  const location = useLocation()
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('All Orders')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadOrders = useCallback(async () => {
    if (!user) {
      setLoading(false)
      return
    }
    setError('')
    try {
      const { data } = await api.get(`/orders/get_orders/${user.id}`)
      setOrders(Array.isArray(data) ? data : [])
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not load your orders.'))
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { loadOrders() }, [loadOrders])

  const visibleOrders = useMemo(() => activeTab === 'All Orders'
    ? orders
    : orders.filter((order) => statusNames[order.orderStatus] === activeTab), [activeTab, orders])

  return (
    <main className="orders-page">
      <div className="orders-layout">
        <div className="orders-header"><h1>My Orders</h1><p>View and track all your BookNext orders</p></div>
        {location.state?.message && <p className="auth-status" role="status">{location.state.message}</p>}
        {error && <p className="adminFormMessage error" role="alert">{error}</p>}
        {user && (
          <div className="order-tabs" role="tablist" aria-label="Order status">
            {tabs.map((tab) => (
              <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'active' : ''} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>
            ))}
          </div>
        )}
        {loading ? <p role="status">Loading orders...</p> : !user ? (
          <div className="no-orders"><h2>Sign in to view your orders</h2></div>
        ) : (
          <div className="orders-list">
            {visibleOrders.map((order) => (
              <article className="order-card" key={order.id}>
                <header className="order-card-header">
                  <div><span>Order #{order.id}</span><small>{order.orderDate ? new Date(order.orderDate).toLocaleString() : 'Date unavailable'}</small></div>
                  <div className="order-header-actions"><span className={`order-status ${(order.orderStatus || '').toLowerCase()}`}>{statusNames[order.orderStatus] || order.orderStatus}</span></div>
                </header>
                <div className="order-card-body">
                  <div className="order-products">
                    {(order.orderItems || []).map((item, index) => (
                      <div className="order-product" key={`${item.bookId || item.bookTitle}-${index}`}>
                        <div><strong>{item.bookTitle || 'Book'}</strong><span>Quantity: {item.quantity}</span></div>
                      </div>
                    ))}
                  </div>
                  <div className="order-total"><span>Order Total</span><strong>₹{Number(order.totalAmount || 0).toFixed(2)}</strong></div>
                </div>
              </article>
            ))}
            {!visibleOrders.length && <div className="no-orders"><h2>No orders found</h2><p>{orders.length ? 'There are no orders in this status.' : 'Your orders will appear here after checkout.'}</p></div>}
          </div>
        )}
      </div>
    </main>
  )
}
