import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Userpage.css";

const Userpage = ({ cartItems, increaseQty, decreaseQty, placeOrder }) => {

  const navigate = useNavigate();

  const [showPayment, setShowPayment] = useState(false);
  const [paymentMode, setPaymentMode] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [razorpayStep, setRazorpayStep] = useState("form");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );
  const deliveryFee = cartItems.length > 0 ? 30 : 0;
  const grandTotal = total + deliveryFee;

  const getPaymentLabel = () => {
    if (paymentMode === "upi") return "UPI";
    if (paymentMode === "debit") return "Debit Card";
    return "Cash on Delivery";
  };

  const finishOrder = () => {
    placeOrder(getPaymentLabel(), grandTotal);
    setShowPayment(false);
    navigate("/myorders");
  };

  const handlePlaceOrder = () => {
    if (paymentMode === "upi") {
      if (!upiId.includes("@")) {
        alert("Please enter a valid UPI ID (e.g. name@upi)");
        return;
      }
      setRazorpayStep("processing");
      setTimeout(() => {
        setRazorpayStep("done");
        setTimeout(finishOrder, 1500);
      }, 2500);
    } else if (paymentMode === "debit") {
      if (!cardNumber || !cardName || !cardExpiry || !cardCVV) {
        alert("Please fill all card details");
        return;
      }
      setRazorpayStep("processing");
      setTimeout(() => {
        setRazorpayStep("done");
        setTimeout(finishOrder, 1500);
      }, 2500);
    } else {
      finishOrder();
    }
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <>
          {/* CART ITEMS */}
          {cartItems.map((item) => (
            <div className="cart-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>₹ {item.price}</p>
              </div>
              <div className="qty-box">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
              <div className="item-total">
                ₹ {item.price * item.quantity}
              </div>
            </div>
          ))}

          {/* BILL SUMMARY */}
          <div className="bill-summary">
            <div className="bill-row">
              <span>Item Total</span>
              <span>₹ {total}</span>
            </div>
            <div className="bill-row">
              <span>Delivery Fee</span>
              <span>₹ {deliveryFee}</span>
            </div>
            <div className="bill-row total-row">
              <span>Grand Total</span>
              <span>₹ {grandTotal}</span>
            </div>
          </div>

          {/* PLACE ORDER BUTTON */}
          <button
            className="place-order-btn"
            onClick={() => { setShowPayment(true); setRazorpayStep("form"); }}
          >
            Place Order →
          </button>
        </>
      )}

      {/* ========== PAYMENT MODAL ========== */}
      {showPayment && (
        <div className="modal-overlay">
          <div className="payment-modal">

            {/* RAZORPAY HEADER */}
            <div className="razorpay-header">
              <div className="razorpay-logo">
                <span className="rp-icon">⚡</span>
                <span className="rp-brand">Razorpay</span>
              </div>
              <div className="razorpay-amount">
                <p>Pay</p>
                <h3>₹ {grandTotal}</h3>
              </div>
              <button className="modal-close" onClick={() => setShowPayment(false)}>✕</button>
            </div>

            {/* PAYMENT TABS */}
            <div className="payment-tabs">
              <button className={paymentMode === "upi" ? "tab active" : "tab"} onClick={() => { setPaymentMode("upi"); setRazorpayStep("form"); }}>
                📱 UPI
              </button>
              <button className={paymentMode === "debit" ? "tab active" : "tab"} onClick={() => { setPaymentMode("debit"); setRazorpayStep("form"); }}>
                💳 Debit Card
              </button>
              <button className={paymentMode === "cod" ? "tab active" : "tab"} onClick={() => { setPaymentMode("cod"); setRazorpayStep("form"); }}>
                💵 Cash on Delivery
              </button>
            </div>

            {/* PAYMENT BODY */}
            <div className="payment-body">

              {/* ---- UPI ---- */}
              {paymentMode === "upi" && (
                <div className="upi-section">
                  {razorpayStep === "form" && (
                    <>
                      <div className="upi-apps">
                        <div className="upi-app"><div className="upi-app-icon gpay">G</div><span>GPay</span></div>
                        <div className="upi-app"><div className="upi-app-icon phonepe">P</div><span>PhonePe</span></div>
                        <div className="upi-app"><div className="upi-app-icon paytm">₹</div><span>Paytm</span></div>
                        <div className="upi-app"><div className="upi-app-icon bhim">B</div><span>BHIM</span></div>
                      </div>
                      <p className="or-divider">— OR enter UPI ID —</p>
                      <input
                        type="text"
                        className="payment-input"
                        placeholder="Enter UPI ID (e.g. name@upi)"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </>
                  )}
                  {razorpayStep === "processing" && (
                    <div className="processing-state">
                      <div className="spinner"></div>
                      <p>Processing payment...</p>
                      <small>Do not close this window</small>
                    </div>
                  )}
                  {razorpayStep === "done" && (
                    <div className="done-state">
                      <div className="done-icon">✓</div>
                      <p>Payment Successful!</p>
                    </div>
                  )}
                </div>
              )}

              {/* ---- DEBIT CARD ---- */}
              {paymentMode === "debit" && (
                <div className="card-section">
                  {razorpayStep === "form" && (
                    <>
                      <div className="card-preview">
                        <div className="card-chip">▮▮</div>
                        <p className="card-num-preview">
                          {cardNumber ? cardNumber.replace(/(.{4})/g, "$1 ").trim() : "•••• •••• •••• ••••"}
                        </p>
                        <div className="card-bottom">
                          <span>{cardName || "CARD HOLDER"}</span>
                          <span>{cardExpiry || "MM/YY"}</span>
                        </div>
                      </div>
                      <input className="payment-input" placeholder="Card Number (16 digits)" maxLength={16} value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))} />
                      <input className="payment-input" placeholder="Name on Card" value={cardName} onChange={(e) => setCardName(e.target.value)} />
                      <div className="card-row">
                        <input className="payment-input" placeholder="MM/YY" maxLength={5} value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} />
                        <input className="payment-input" placeholder="CVV" maxLength={3} type="password" value={cardCVV} onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, ""))} />
                      </div>
                    </>
                  )}
                  {razorpayStep === "processing" && (
                    <div className="processing-state">
                      <div className="spinner"></div>
                      <p>Verifying card details...</p>
                      <small>Do not close this window</small>
                    </div>
                  )}
                  {razorpayStep === "done" && (
                    <div className="done-state">
                      <div className="done-icon">✓</div>
                      <p>Payment Successful!</p>
                    </div>
                  )}
                </div>
              )}

              {/* ---- CASH ON DELIVERY ---- */}
              {paymentMode === "cod" && (
                <div className="cod-section">
                  <div className="cod-icon">💵</div>
                  <h3>Cash on Delivery</h3>
                  <p>Pay <strong>₹ {grandTotal}</strong> when your order arrives at your doorstep.</p>
                  <p className="cod-note">Please keep exact change ready.</p>
                </div>
              )}
            </div>

            {/* PAY BUTTON */}
            {razorpayStep === "form" && (
              <button className="pay-now-btn" onClick={handlePlaceOrder}>
                {paymentMode === "cod" ? `Confirm Order · ₹ ${grandTotal}` : `Pay Now · ₹ ${grandTotal}`}
              </button>
            )}

            <p className="secure-note">🔒 Secured by Razorpay</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Userpage;