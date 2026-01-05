import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockData';
import '../styles/Shop.css';

export default function Shop() {
  const [sortOption, setSortOption] = useState('featured');

  return (
    <main className="shop-page">

      {/* ================= HERO ================= */}
      <section className="shop-hero">
        <div className="shop-hero-overlay">
          <h1>Shop Women’s Collection</h1>
          <p>Home / Shop</p>
        </div>
      </section>

      {/* ================= SHOP LAYOUT ================= */}
      <section className="container shop-layout">

        {/* ========== FILTER PANEL (Sidebar) ========== */}
        <aside className="shop-filters">
          
          <div className="filter-group">
            <h4>Category</h4>
            <label><input type="checkbox" /> All Dresses</label>
            <label><input type="checkbox" /> Tops</label>
            <label><input type="checkbox" /> Blouses</label>
            <label><input type="checkbox" /> Bottoms</label>
            <label><input type="checkbox" /> Outerwear</label>
            <label><input type="checkbox" /> Accessories</label>
          </div>

          <div className="filter-group">
            <h4>Size</h4>
            <div className="size-grid">
              {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                <label key={size} className="size-option">
                  <input type="checkbox" />
                  <span>{size}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Color</h4>
            <label><input type="checkbox" /> Black</label>
            <label><input type="checkbox" /> White</label>
            <label><input type="checkbox" /> Beige</label>
            <label><input type="checkbox" /> Grey</label>
          </div>

          <div className="filter-group">
            <h4>Price</h4>
            <label><input type="checkbox" /> ₦0 – ₦50,000</label>
            <label><input type="checkbox" /> ₦50,000 – ₦150,000</label>
            <label><input type="checkbox" /> ₦150,000+</label>
          </div>

        </aside>

        {/* ========== PRODUCTS AREA ========== */}
        <div className="shop-products">

          {/* SORT BAR */}
          <div className="shop-sort">
            <span>Showing all {products.length} results</span>
            <select 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>

          {/* PRODUCT GRID - Dynamic Mapping */}
          <div className="product-grid">
            {products.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="product-card">
                <div className="image-wrapper">
                  <img src={product.image} alt={product.name} />
                  {/* Optional: Add 'New' tag if property exists */}
                  {product.isNew && <span className="tag-new">New</span>}
                </div>
                <div className="product-details">
                  <h4>{product.name}</h4>
                  <span>₦{product.price.toLocaleString()}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* PAGINATION */}
          <div className="pagination">
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>→</button>
          </div>

        </div>

      </section>
    </main>
  );
}