import React from "react";
import "./MyOrders.css";

const MyOrders = ({ orders }) => {

  if (orders.length === 0) {
    return (
      <div className="myorders-empty">
        <div className="empty-icon">📦</div>
        <h2>No Orders Yet</h2>
        <p>Your placed orders will appear here.</p>
      </div>
    );
  }

  return (
    <div className="myorders-container">
      <h1>My Orders</h1>

      {orders.map((order, index) => (
        <div className="order-card" key={index}>

          <div className="order-header">
            <div>
              <h3>Order #{order.id}</h3>
              <p className="order-date">{order.date}</p>
            </div>
            <div className="order-status">
              <span className="status-badge">{order.status}</span>
            </div>
          </div>

          <div className="order-items">
            {order.items.map((item) => (
              <div className="order-item-row" key={item.id}>
                <img src={item.image} alt={item.name} />
                <span className="order-item-name">{item.name}</span>
                <span className="order-item-qty">x{item.quantity}</span>
                <span className="order-item-price">₹ {item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="order-footer">
            <div className="order-payment-mode">
              💳 {order.paymentMode}
            </div>
            <div className="order-total">
              Total: <strong>₹ {order.total}</strong>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default MyOrders;