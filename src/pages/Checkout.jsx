import React, { useState } from 'react';
import '../styles/Checkout.css';

// Using the same cart data logic as provided in your text file [cite: 37]
const CART_ITEMS = [
  { id: 1, name: 'Silk Blend Shirt', price: 89000, qty: 1, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=150' },
  { id: 2, name: 'Linen Summer Dress', price: 149000, qty: 2, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150' }
];

export default function Checkout() {
  const [shippingMethod, setShippingMethod] = useState('standard');

  const SHIPPING_RATES = {
    standard: 5000,
    express: 15000
  };

  const subtotal = CART_ITEMS.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingCost = SHIPPING_RATES[shippingMethod];
  const tax = subtotal * 0.075; // 7.5% Tax [cite: 40]
  const total = subtotal + shippingCost + tax;

  return (
    <main className="checkout-page">
      <div className="container checkout-container">
        
        {/* LEFT COLUMN: FORMS */}
        <section className="checkout-forms">
          <div className="checkout-header">
            <h1>Checkout</h1>
            <p>Already have an account? <a href="/login">Log in</a></p>
          </div>

          {/* Contact */}
          <div className="form-section">
            <h3>Contact Information</h3>
            <input type="email" placeholder="Email address" className="full-width" />
          </div>

          {/* Shipping Address [cite: 43] */}
          <div className="form-section">
            <h3>Shipping Address</h3>
            <div className="form-row">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>
            <input type="text" placeholder="Address" className="full-width" />
            <input type="text" placeholder="Apartment, suite, etc. (optional)" className="full-width" />
            <div className="form-row">
               <input type="text" placeholder="City" />
               <input type="text" placeholder="State" />
               <input type="text" placeholder="Postal Code" />
            </div>
            <input type="tel" placeholder="Phone number" className="full-width" />
          </div>

          {/* Shipping Method [cite: 46] */}
          <div className="form-section">
            <h3>Shipping Method</h3>
            <div className="radio-group">
              <label className={`radio-option ${shippingMethod === 'standard' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="shipping" 
                  checked={shippingMethod === 'standard'}
                  onChange={() => setShippingMethod('standard')}
                />
                <span>Standard Shipping</span>
                <span className="price">₦5,000</span>
              </label>
              
              <label className={`radio-option ${shippingMethod === 'express' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="shipping" 
                  checked={shippingMethod === 'express'}
                  onChange={() => setShippingMethod('express')}
                />
                <span>Express Shipping</span>
                <span className="price">₦15,000</span>
              </label>
            </div>
          </div>

          {/* Payment [cite: 50] */}
          <div className="form-section">
            <h3>Payment</h3>
            <div className="payment-box">
               <div className="payment-header">
                 <input type="radio" checked readOnly /> Credit / Debit Card
               </div>
               <div className="payment-body">
                 <input type="text" placeholder="Card number" className="full-width" />
                 <div className="form-row">
                   <input type="text" placeholder="Expiration (MM/YY)" />
                   <input type="text" placeholder="Security Code" />
                 </div>
               </div>
            </div>
          </div>

          <button className="btn-pay">Pay ₦{total.toLocaleString()}</button>
        </section>


        {/* RIGHT COLUMN: SUMMARY [cite: 52] */}
        <aside className="checkout-summary-panel">
          <div className="order-items">
            {CART_ITEMS.map(item => (
              <div key={item.id} className="summary-item">
                <div className="img-badge-wrapper">
                  <img src={item.image} alt={item.name} />
                  <span className="badge-qty">{item.qty}</span>
                </div>
                <div className="item-name">{item.name}</div>
                <div className="item-price">₦{(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>

          <div className="cost-breakdown">
            <div className="row">
              <span>Subtotal</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="row">
              <span>Shipping</span>
              <span>₦{shippingCost.toLocaleString()}</span>
            </div>
            <div className="row">
              <span>Tax (7.5%)</span>
              <span>₦{tax.toLocaleString()}</span>
            </div>
          </div>

          <div className="total-row">
            <span>Total</span>
            <span className="total-amount">₦{total.toLocaleString()}</span>
          </div>
        </aside>

      </div>
    </main>
  );
}