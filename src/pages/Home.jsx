import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockData';
import '../styles/Home.css';

export default function Home() {
  const featuredProducts = products.slice(0, 3); // Dynamic data

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Timeless<br/>Elegance</h1>
          <p>Discover the new Spring/Summer collection.</p>
          <Link to="/shop" className="btn-primary">Explore Collection</Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured container">
        <div className="section-header">
          <h2>New Arrivals</h2>
          <Link to="/shop" className="view-all">View All</Link>
        </div>
        
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <div className="image-wrapper">
                  <img src={product.image} alt={product.name} />
                  {product.isNew && <span className="tag-new">New</span>}
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>${product.price}.00</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial/Banner Section */}
      <section className="editorial">
         <div className="editorial-content">
            <h2>The Minimalist Edit</h2>
            <p>Curated styles for the conscious individual.</p>
            <Link to="/blog" className="btn-outline">Read the Journal</Link>
         </div>
      </section>
    </main>
  );
}