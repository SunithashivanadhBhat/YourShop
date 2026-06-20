import React, { useState } from "react";
import "./placeOrder.css";
import Nav from "./nav";
export default function Checkout() {
  const [payment, setPayment] = useState("card");

  return (
    <div>
      <Nav/>
       <div className="checkout-container">
      <div className="checkout-card">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-content">
          {/* LEFT SECTION */}
          <div className="left-section">
            <h2>Shipping Information</h2>

            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="text" placeholder="Street Address" />

            <div className="row">
              <input type="text" placeholder="City" />
              <input type="text" placeholder="Postal Code" />
            </div>

            <input type="text" placeholder="Country" />

            <h2 className="payment-title">Payment Method</h2>

            <div className="payment-box">
              <label>
                <input
                  type="radio"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                />
                Credit Card
              </label>

              {payment === "card" && (
                <div className="card-details">
                  <input type="text" placeholder="Card Number" />
                  <div className="row">
                    <input type="text" placeholder="MM/YY" />
                    <input type="text" placeholder="CVC" />
                  </div>
                </div>
              )}

              <label>
                <input
                  type="radio"
                  checked={payment === "paypal"}
                  onChange={() => setPayment("paypal")}
                />
                PayPal
              </label>

              <label>
                <input
                  type="radio"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                />
                Cash on Delivery
              </label>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="right-section">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal:</span>
              <span>$120.00</span>
            </div>

            <div className="summary-row">
              <span>Shipping:</span>
              <span>$5.00</span>
            </div>

            <div className="summary-row">
              <span>Tax:</span>
              <span>$3.00</span>
            </div>

            <div className="summary-total">
              <span>Total:</span>
              <span>$128.00</span>
            </div>

            <button className="place-order-btn">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
