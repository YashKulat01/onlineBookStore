import { useMemo, useState } from 'react'
import './Orders.css'

const orders = [
  {
    id: 'BN240518',
    date: 'Placed on 18 May 2024',
    status: 'Delivered',
    total: 648,
    items: [
      {
        title: 'Atomic Habits',
        author: 'James Clear',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300',
      },
      {
        title: 'The Psychology of Money',
        author: 'Morgan Housel',
        image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300',
      },
    ],
  },
  {
    id: 'BN240509',
    date: 'Placed on 09 May 2024',
    status: 'Shipped',
    total: 492,
    items: [
      {
        title: 'Dune',
        author: 'Frank Herbert',
        image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300',
      },
    ],
  },
  {
    id: 'BN240502',
    date: 'Placed on 02 May 2024',
    status: 'Processing',
    total: 299,
    items: [
      {
        title: 'Deep Work',
        author: 'Cal Newport',
        image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300',
      },
    ],
  },
]

const tabs = ['All Orders', 'Processing', 'Shipped', 'Delivered']

export default function Orders() {
  const [activeTab, setActiveTab] = useState('All Orders')

  const visibleOrders = useMemo(
    () =>
      activeTab === 'All Orders'
        ? orders
        : orders.filter((order) => order.status === activeTab),
    [activeTab],
  )

  return (
    <main className="orders-page">
      <div className="orders-layout">
        <div className="orders-header">
          <h1>My Orders</h1>
          <p>View and track all your BookNest orders</p>
        </div>

        <div className="order-tabs" role="tablist" aria-label="Order status">
          {tabs.map((tab) => (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={activeTab === tab ? 'active' : ''}
              key={tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="orders-list">
          {visibleOrders.map((order) => (
            <article className="order-card" key={order.id}>
              <header className="order-card-header">
                <div>
                  <span>Order #{order.id}</span>
                  <small>{order.date}</small>
                </div>
                <div className="order-header-actions">
                  <span className={`order-status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </header>

              <div className="order-card-body">
                <div className="order-products">
                  {order.items.map((item) => (
                    <div className="order-product" key={item.title}>
                      <img src={item.image} alt={item.title} />
                      <div>
                        <strong>{item.title}</strong>
                        <span>by {item.author}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <span>Order Total</span>
                  <strong>₹{order.total}</strong>
                </div>
              </div>

            </article>
          ))}

          {!visibleOrders.length && (
            <div className="no-orders">
              <h2>No orders found</h2>
              <p>There are no orders in this category.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
