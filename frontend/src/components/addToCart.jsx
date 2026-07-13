import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromCart, updateQty, clearCart } from "../reduxs/cartslice";
import "./addToCart.css";
import { buildApiUrl } from "../api";

const formatINR = (amount) =>
  `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

/* ── Icons ── */
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CartIconSVG = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const TagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const HeadphonesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
    <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

/* ── Large Cart Illustration SVG ── */
const CartIllustration = () => (
  <svg className="cart-icon-large" viewBox="0 0 100 90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="18" width="38" height="44" rx="4" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.6)" strokeWidth="2"/>
    <path d="M30 18 C30 12 50 12 50 18" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M10 55 L16 55 L22 75 L70 75 L76 58 L22 58" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="32" cy="80" r="4" fill="rgba(255,255,255,0.6)"/>
    <circle cx="62" cy="80" r="4" fill="rgba(255,255,255,0.6)"/>
    <line x1="10" y1="55" x2="6" y2="48" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleUpdateQty = (id, delta) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      dispatch(updateQty({ id, qty: item.qty + delta }));
    }
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      dispatch(clearCart());
    }
  };

  const handleContinueShopping = () => {
    navigate("/");
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setIsCheckingOut(true);
    try {
      // Get customer ID from localStorage or create guest customer
      const customerId = localStorage.getItem("customerId") || "guest_customer_" + Date.now();

      const response = await fetch(buildApiUrl("/api/orders/create"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          products: cartItems.map(item => ({
            productId: item.id,
            quantity: item.qty,
            price: item.price
          })),
          totalAmount: subtotal + shipping,
          customerId: customerId
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Order placed successfully!\nOrder ID: ${data.order._id}`);
        localStorage.setItem("lastOrderId", data.order._id);
        dispatch(clearCart());
        navigate("/orders");
      } else {
        alert(data.msg || "Failed to place order");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Error during checkout. Make sure backend server is running on port 5000");
    } finally {
      setIsCheckingOut(false);
    }
  };

  const items = cartItems;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = items.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  // Empty cart state
  if (items.length === 0) {
    return (
      <>
      <div className="cart-page">
        <div className="cart-banner">
          <div className="banner-content">
            <div className="banner-check-icon">
              <CartIconSVG />
            </div>
            <div className="banner-text">
              <h2>Your cart is empty</h2>
              <p>Start adding items to your cart<br />and see them here.</p>
            </div>
          </div>
        </div>
        <div className="cart-body">
          <div className="cta-buttons">
            <button className="btn-continue" onClick={handleContinueShopping}>
              <ArrowLeftIcon />
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
      </>
    );
  }

  return (
    <>
    <div className="cart-page">
      <div className="cart-banner">
        <div className="banner-content">
          <div className="banner-check-icon">
            <CheckIcon />
          </div>
          <div className="banner-text">
            <h2>Added to Cart!</h2>
            <p>Your products are ready for checkout.<br />Review and complete your order.</p>
          </div>
        </div>
        <div className="banner-cart-illustration">
          <CartIllustration />
          <div className="banner-check-small">
            <CheckIcon />
          </div>
        </div>
      </div>

      <div className="cart-body">
        <div className="cart-header">
          <div className="cart-title">
            <CartIconSVG />
            Your Cart ({items.length} Items)
          </div>
          <button className="clear-cart-btn" onClick={handleClearCart}>
            <TrashIcon /> Clear Cart
          </button>
        </div>

        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="item-image-wrapper">
                {item.image ? (
                  <img src={item.image} alt={item.name} />
                ) : (
                  <span className="item-emoji">📦</span>
                )}
              </div>
              <div className="item-details">
                <div className="item-name">{item.name}</div>
                <div className="item-meta">{item.description?.substring(0, 50) || "Product"}...</div>
                <div className="item-price">{formatINR(item.price)}</div>
              </div>
              <div className="item-actions">
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => handleUpdateQty(item.id, -1)}>−</button>
                  <span className="qty-value">{item.qty}</span>
                  <button className="qty-btn" onClick={() => handleUpdateQty(item.id, 1)}>+</button>
                </div>
                <div className="item-total-price">{formatINR(item.price * item.qty)}</div>
                <button className="delete-btn" onClick={() => handleRemoveItem(item.id)}>
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <div className="summary-title">
            <TagIcon />
            Order Summary
          </div>
          <div className="summary-row">
            <span>Subtotal ({items.length} Items)</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping Charges</span>
            <span>{formatINR(shipping)}</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-total">
            <div>
              <div className="total-label">Total Amount</div>
              <div className="total-sub">(Inclusive of all taxes)</div>
            </div>
            <div className="total-amount">{formatINR(total)}</div>
          </div>
        </div>

        <div className="cta-buttons">
          <button
            className="btn-checkout"
            onClick={handleCheckout}
            disabled={isCheckingOut}
          >
            <LockIcon />
            {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
          </button>
          <button className="btn-continue" onClick={handleContinueShopping}>
            <ArrowLeftIcon />
            Continue Shopping
          </button>
        </div>
      </div>

      <div className="trust-badges">
        <div className="badge">
          <div className="badge-icon"><ShieldIcon /></div>
          <div className="badge-label">Secure Payments</div>
          <div className="badge-sub">100% Safe &amp; Secure</div>
        </div>
        <div className="badge">
          <div className="badge-icon"><TruckIcon /></div>
          <div className="badge-label">Fast Delivery</div>
          <div className="badge-sub">On time, every time</div>
        </div>
        <div className="badge">
          <div className="badge-icon"><StarIcon /></div>
          <div className="badge-label">Quality Assured</div>
          <div className="badge-sub">Premium Products</div>
        </div>
        <div className="badge">
          <div className="badge-icon"><HeadphonesIcon /></div>
          <div className="badge-label">24/7 Support</div>
          <div className="badge-sub">We're here to help</div>
        </div>
      </div>
    </div>
    </>
  );
}
   

// const TrashIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <polyline points="3 6 5 6 21 6" />
//     <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
//     <path d="M10 11v6M14 11v6" />
//     <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
//   </svg>
// );

// const TagIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
//     <line x1="7" y1="7" x2="7.01" y2="7" />
//   </svg>
// );

// const LockIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
//     <path d="M7 11V7a5 5 0 0 1 10 0v4" />
//   </svg>
// );

// const ArrowLeftIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//     <line x1="19" y1="12" x2="5" y2="12" />
//     <polyline points="12 19 5 12 12 5" />
//   </svg>
// );

// const ShieldIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//     <polyline points="9 12 11 14 15 10" />
//   </svg>
// );

// const TruckIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="1" y="3" width="15" height="13" />
//     <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
//     <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
//   </svg>
// );

// const StarIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
//     <polyline points="9 12 11 14 15 10" />
//   </svg>
// );

// const HeadphonesIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
//     <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
//     <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
//   </svg>
// );

// /* ── Large Cart Illustration SVG ── */
// const CartIllustration = () => (
//   <svg className="cart-icon-large" viewBox="0 0 100 90" fill="none" xmlns="http://www.w3.org/2000/svg">
//     {/* Shopping bag */}
//     <rect x="22" y="18" width="38" height="44" rx="4" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.6)" strokeWidth="2"/>
//     <path d="M30 18 C30 12 50 12 50 18" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="none" strokeLinecap="round"/>
//     {/* Cart */}
//     <path d="M10 55 L16 55 L22 75 L70 75 L76 58 L22 58" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
//     <circle cx="32" cy="80" r="4" fill="rgba(255,255,255,0.6)"/>
//     <circle cx="62" cy="80" r="4" fill="rgba(255,255,255,0.6)"/>
//     <line x1="10" y1="55" x2="6" y2="48" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round"/>
//   </svg>
// );

// export default function CartPage() {
//   const [items, setItems] = useState(initialItems);

//   const updateQty = (id, delta) => {
//     setItems((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
//       )
//     );
//   };

//   const removeItem = (id) => {
//     setItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   const clearCart = () => setItems([]);

//   const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
//   const shipping = items.length > 0 ? 99 : 0;
//   const total = subtotal + shipping;

//   return (
//     <div className="cart-page">
//       {/* ── Banner ── */}
//       <div className="cart-banner">
//         <div className="banner-content">
//           <div className="banner-check-icon">
//             <CheckIcon />
//           </div>
//           <div className="banner-text">
//             <h2>Added to Cart!</h2>
//             <p>Your product has been successfully added<br />to your cart.</p>
//           </div>
//         </div>
//         {/* Illustration */}
//         <div className="banner-cart-illustration">
//           <CartIllustration />
//           <div className="banner-check-small">
//             <CheckIcon />
//           </div>
//         </div>
//         {/* Sparkles */}
//         <span className="sparkle sparkle-1">✦</span>
//         <span className="sparkle sparkle-2">✦</span>
//         <span className="sparkle sparkle-3">✦</span>
//       </div>

//       {/* ── Body ── */}
//       <div className="cart-body">
//         {/* Cart header */}
//         <div className="cart-header">
//           <div className="cart-title">
//             <CartIconSVG />
//             Your Cart ({items.length} Items)
//           </div>
//           <button className="clear-cart-btn" onClick={clearCart}>
//             <TrashIcon /> Clear Cart
//           </button>
//         </div>

//         {/* Items */}
//         <div className="cart-items">
//           {items.map((item) => (
//             <div className="cart-item" key={item.id}>
//               <div className="item-image-wrapper">
//                 <span className="item-emoji">{item.emoji}</span>
//               </div>
//               <div className="item-details">
//                 <div className="item-name">{item.name}</div>
//                 <div className="item-meta">{item.meta}</div>
//                 <div className="item-price">{formatINR(item.price)}</div>
//               </div>
//               <div className="item-actions">
//                 <div className="qty-controls">
//                   <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
//                   <span className="qty-value">{item.qty}</span>
//                   <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
//                 </div>
//                 <div className="item-total-price">{formatINR(item.price * item.qty)}</div>
//                 <button className="delete-btn" onClick={() => removeItem(item.id)}>
//                   <TrashIcon />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Order Summary */}
//         <div className="order-summary">
//           <div className="summary-title">
//             <TagIcon />
//             Order Summary
//           </div>
//           <div className="summary-row">
//             <span>Subtotal ({items.length} Items)</span>
//             <span>{formatINR(subtotal)}</span>
//           </div>
//           <div className="summary-row">
//             <span>Shipping Charges</span>
//             <span>{formatINR(shipping)}</span>
//           </div>
//           <hr className="summary-divider" />
//           <div className="summary-total">
//             <div>
//               <div className="total-label">Total Amount</div>
//               <div className="total-sub">(Inclusive of all taxes)</div>
//             </div>
//             <div className="total-amount">{formatINR(total)}</div>
//           </div>
//         </div>

//         {/* CTA Buttons */}
//         <div className="cta-buttons">
//           <button className="btn-checkout">
//             <LockIcon />
//             Proceed to Checkout
//           </button>
//           <button className="btn-continue">
//             <ArrowLeftIcon />
//             Continue Shopping
//           </button>
//         </div>
//       </div>

//       {/* ── Trust Badges ── */}
//       <div className="trust-badges">
//         <div className="badge">
//           <div className="badge-icon"><ShieldIcon /></div>
//           <div className="badge-label">Secure Payments</div>
//           <div className="badge-sub">100% Safe &amp; Secure</div>
//         </div>
//         <div className="badge">
//           <div className="badge-icon"><TruckIcon /></div>
//           <div className="badge-label">Fast Delivery</div>
//           <div className="badge-sub">On time, every time</div>
//         </div>
//         <div className="badge">
//           <div className="badge-icon"><StarIcon /></div>
//           <div className="badge-label">Quality Assured</div>
//           <div className="badge-sub">Premium Products</div>
//         </div>
//         <div className="badge">
//           <div className="badge-icon"><HeadphonesIcon /></div>
//           <div className="badge-label">24/7 Support</div>
//           <div className="badge-sub">We're here to help</div>
//         </div>
//       </div>
//     </div>
//   );
// }