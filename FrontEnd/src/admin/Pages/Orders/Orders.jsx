import { useCallback, useEffect, useState } from "react";
import { api, getErrorMessage } from "../../../api";
import { useAuth } from "../../../AuthContext";
import { useToast } from "../../../ToastContext";
import "./Orders.css";

const statusLabels = { PENDING_PAYMENT: "Pending Payment", PLACED: "Placed", CONFIRMED: "Confirmed", PREPARING: "Preparing", DELIVERED: "Delivered", CANCELLED: "Cancelled" };
const statusActions = { PLACED: [["confirm", "Confirm order"], ["cancel", "Cancel order"]], CONFIRMED: [["prepare", "Mark preparing"]], PREPARING: [["deliver", "Mark delivered"]] };

export default function AdminOrders() {
  const { isAdmin } = useAuth();
  const showToast = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/orders/get_all");
      setOrders(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load customer orders."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadOrders(); }, [loadOrders]);

  const updateStatus = async (id, action) => {
    setUpdatingId(id);
    setError("");
    try {
      const { data } = await api.put(`/orders/${id}/${action}`);
      setOrders((current) => current.map((order) => order.id === id ? data : order));
      showToast(`Order #${id} updated.`);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not update this order."));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="bookAdminPage adminOrdersPage">
      <header className="adminPageHeader">
        <p className="adminEyebrow">Fulfilment</p>
        <h1>Customer orders</h1>
        <p>Review purchases and keep order status up to date.</p>
      </header>
      {error && <p className="adminFormMessage error ordersError" role="alert">{error}</p>}
      {loading ? <div className="ordersAdminEmpty" role="status">Loading orders...</div> : !isAdmin ? (
        <div className="ordersAdminEmpty">Sign in with an administrator account to view orders.</div>
      ) : orders.length === 0 ? (
        <div className="ordersAdminEmpty"><h2>No orders yet</h2><p>New bookstore orders will appear here.</p></div>
      ) : <div className="ordersAdminList">
        {orders.map((order) => {
          const status = order.orderStatus || "PLACED";
          return (
          <article className="adminOrderCard" key={order.id}>
            <header className="adminOrderHeader">
              <div><strong>Order #{order.id}</strong><span>{order.orderDate ? new Date(order.orderDate).toLocaleString() : "Date unavailable"}</span></div>
              <span className={`adminOrderStatus ${status.toLowerCase()}`}>{statusLabels[status] || status}</span>
            </header>
            <div className="adminOrderBody">
              <ul>
                {(order.orderItems || []).map((item, index) => (
                  <li key={`${item.bookId || item.bookTitle}-${index}`}>
                    <span><strong>{item.bookTitle || "Book"}</strong><small>Quantity: {item.quantity}</small></span>
                    <span>₹{(Number(item.bookPrice || 0) * Number(item.quantity || 0)).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <p className="adminOrderTotal"><span>Order total</span><strong>₹{Number(order.totalAmount || 0).toFixed(2)}</strong></p>
            </div>
            {(statusActions[status] || []).length > 0 && <div className="adminOrderActions">
              {statusActions[status].map(([action, label]) => (
                <button key={action} type="button" className={action === "cancel" ? "adminCancelButton" : "adminPrimaryButton"} onClick={() => updateStatus(order.id, action)} disabled={updatingId !== null}>
                  {updatingId === order.id ? "Updating..." : label}
                </button>
              ))}
            </div>}
          </article>
        )})}
      </div>}
    </section>
  );
}
