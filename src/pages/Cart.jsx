import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Cart.css';

// Initial data based on your text file [cite: 20]
const INITIAL_CART = [
  {
    id: 1,
    name: 'Silk Blend Shirt',
    price: 89000,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    size: 'M'
  },
  {
    id: 2,
    name: 'Linen Summer Dress',
    price: 149000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    size: 'S'
  }
];

export default function Cart() {
  const [cart, setCart] = useState(INITIAL_CART);
  const [promo, setPromo] = useState('');

  // Update quantity logic [cite: 22]
  const updateQty = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Remove item logic [cite: 23]
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Calculate subtotal [cite: 24]
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="cart-page">
      <div className="container">
        
        {/* HEADER */}
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <Link to="/shop" className="continue-shopping">Continued Shopping</Link>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/shop" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="cart-layout">
            
            {/* LEFT: CART ITEMS */}
            <div className="cart-items">
              <div className="cart-table-header">
                <span>Product</span>
                <span>Quantity</span>
                <span>Total</span>
              </div>
              
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <div className="cart-image">
                       <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p className="item-meta">Size: {item.size}</p>
                      <p className="item-price">₦{item.price.toLocaleString()}</p>
                      <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                    </div>
                  </div>

                  <div className="item-quantity">
                    <div className="qty-selector">
                       <button onClick={() => updateQty(item.id, -1)}>−</button>
                       <input type="text" readOnly value={item.quantity} />
                       <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>

                  <div className="item-total">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT: SUMMARY */}
            <aside className="cart-summary">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping</span>
                <span className="text-muted">Calculated at checkout</span>
              </div>

              <div className="promo-code">
                 <p>Promo Code</p>
                 <div className="promo-input">
                   <input 
                     type="text" 
                     placeholder="Enter code" 
                     value={promo}
                     onChange={(e) => setPromo(e.target.value)}
                   />
                   <button>Apply</button>
                 </div>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>

              <Link to="/checkout" className="btn-checkout">
                Proceed to Checkout
              </Link>
              
              <div className="secure-checkout">
                <p>🔒 Secure Checkout</p>
              </div>
            </aside>

          </div>
        )}
      </div>
    </main>
  );
}