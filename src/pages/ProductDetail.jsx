import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/mockData';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('description');
  
  // Find the product dynamically. Fallback to first item if not found for demo safety.
  const product = products.find(p => p.id === parseInt(id)) || products[0];

  return (
    <main className="product-detail-page">
      <div className="container">
        
        {/* ================= PRODUCT SECTION ================= */}
        <section className="product-detail-main">
          
          {/* LEFT: IMAGES */}
          <div className="product-gallery">
            <div className="main-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="thumbnail-row">
              <img src={product.image} alt="Thumb 1" className="active" />
              <div className="thumbnail-placeholder" />
              <div className="thumbnail-placeholder" />
              <div className="thumbnail-placeholder" />
            </div>
          </div>

          {/* RIGHT: INFO */}
          <div className="product-info-panel">
            <h1>{product.name}</h1>

            <div className="rating-row">
              <span className="stars">★★★★☆</span>
              <span className="reviews-count">(124 reviews)</span>
            </div>

            <p className="price">₦{product.price.toLocaleString()}</p>

            <p className="short-description">
              {product.description || "Crafted from premium materials, this piece combines luxury with comfort for everyday sophistication."}
            </p>

            {/* SIZE */}
            <div className="option-group">
              <h4>Size</h4>
              <div className="option-buttons">
                {['XS', 'S', 'M', 'L', 'XL'].map(s => (
                  <button key={s}>{s}</button>
                ))}
              </div>
            </div>

            {/* COLOR */}
            <div className="option-group">
              <h4>Color</h4>
              <div className="color-options">
                <span className="color-swatch" style={{background: '#d2b48c'}} title="Beige"></span>
                <span className="color-swatch" style={{background: '#000000'}} title="Black"></span>
                <span className="color-swatch" style={{background: '#ffffff', border: '1px solid #ddd'}} title="White"></span>
              </div>
            </div>

            {/* QUANTITY & ADD TO CART */}
            <div className="action-row">
              <div className="quantity-selector">
                <button>-</button>
                <input type="number" min="1" defaultValue="1" readOnly />
                <button>+</button>
              </div>
              <button className="btn-add-to-cart">Add to Cart</button>
            </div>
          </div>
        </section>

        {/* ================= TABS ================= */}
        <section className="product-tabs">
          <div className="tab-header">
            {['description', 'reviews', 'shipping'].map(tab => (
              <button
                key={tab}
                className={activeTab === tab ? 'active' : ''}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="tab-pane fade-in">
                <p>Designed with a refined silhouette and impeccable tailoring, this piece transitions effortlessly from work to evening wear.</p>
                <ul>
                  <li>Material: 100% Premium Cotton</li>
                  <li>Care: Dry clean only</li>
                  <li>Made in Italy</li>
                </ul>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="tab-pane fade-in reviews-section">
                <div className="review-item">
                   <strong>Amazing quality</strong>
                   <p>The fabric is luxurious and the fit is perfect.</p>
                   <span className="review-date">Sarah M. — May 16, 2024</span>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="tab-pane fade-in">
                 <p>Standard delivery: 3–5 business days. Free shipping on orders over ₦150,000.</p>
              </div>
            )}
          </div>
        </section>

        {/* ================= RELATED PRODUCTS ================= */}
        <section className="related-products">
          <h2>You May Also Like</h2>
          <div className="product-grid">
             {products.slice(0, 3).map(p => (
                <Link to={`/product/${p.id}`} key={p.id} className="product-card">
                  <div className="image-wrapper">
                    <img src={p.image} alt={p.name} />
                  </div>
                  <div className="product-details">
                    <h4>{p.name}</h4>
                    <span>₦{p.price.toLocaleString()}</span>
                  </div>
                </Link>
             ))}
          </div>
        </section>

      </div>
    </main>
  );
}