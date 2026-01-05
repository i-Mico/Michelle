import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/Blogpost.css';

export default function BlogPost() {
  const { slug } = useParams();
  
  // In a real app, find post by slug from data. 
  // Static content used here per your design text file.
  const post = {
    title: 'The Art of Minimal Fashion',
    category: 'STYLE',
    date: 'March 12, 2025',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    content: `
      Minimal fashion is more than a trend — it is a lifestyle philosophy.
      By focusing on clean silhouettes, neutral palettes, and quality materials, minimalism allows clothing to speak through craftsmanship rather than excess.
      
      At MICHELLE, we believe minimal fashion empowers confidence, versatility, and sustainability. A well-curated wardrobe reduces waste and elevates everyday dressing.
      
      True elegance is effortless. Minimal fashion proves that timeless design never needs loud statements.
    `
  };

  return (
    <main className="blog-post-page">
      <article className="post-container">
        
        {/* HEADER */}
        <header className="post-header">
          <div className="post-meta">
            <span className="category">{post.category}</span>
            <span className="date">{post.date}</span>
          </div>
          <h1>{post.title}</h1>
        </header>

        {/* FEATURE IMAGE */}
        <div className="post-image">
          <img src={post.image} alt={post.title} />
        </div>

        {/* BODY */}
        <div className="post-content">
           {post.content.split('\n').map((para, index) => (
             para.trim() && <p key={index}>{para}</p>
           ))}
        </div>

        {/* FOOTER CTA */}
        <div className="post-footer">
           <hr />
           <div className="cta-box">
             <h3>Inspired?</h3>
             <p>Explore our collections inspired by minimal elegance.</p>
             <Link to="/shop" className="btn-black">Shop The Look</Link>
           </div>
           <div className="back-link">
             <Link to="/blog">← Back to Journal</Link>
           </div>
        </div>

      </article>
    </main>
  );
}