import "./Orders.css";

const orders = [
  { id: 1001, date: "18 May 2024", status: "Placed", total: "648.00", items: ["Atomic Habits", "The Psychology of Money"] },
  { id: 1002, date: "09 May 2024", status: "Preparing", total: "492.00", items: ["Dune"] },
];

export default function AdminOrders() {
  return (
    <section className="bookAdminPage adminOrdersPage">
      <header className="adminPageHeader">
        <p className="adminEyebrow">Fulfilment</p>
        <h1>Customer orders</h1>
        <p>Review purchases and keep order status up to date.</p>
      </header>

      <div className="ordersAdminList">
        {orders.map((order) => (
          <article className="adminOrderCard" key={order.id}>
            <header className="adminOrderHeader">
              <div>
                <strong>Order #{order.id}</strong>
                <span>{order.date}</span>
              </div>
              <span className="adminOrderStatus">{order.status}</span>
            </header>
            <div className="adminOrderBody">
              <ul>
                {order.items.map((item) => (
                  <li key={item}>
                    <strong>{item}</strong>
                  </li>
                ))}
              </ul>
              <p className="adminOrderTotal">
                <span>Order total</span>
                <strong>₹{order.total}</strong>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
