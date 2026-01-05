import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/mockData'; // Ensure this exists in your mockData
import '../styles/Blog.css';

export default function Blog() {
  // Fallback data if mockData isn't populated yet
  const posts = blogPosts || [
    {
      slug: "art-of-minimal-fashion",
      title: "The Art of Minimal Fashion",
      date: "March 12, 2025",
      category: "STYLE",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      excerpt: "Discover how minimalism is redefining modern wardrobes and why less is truly more."
    },
    {
      slug: "sustainable-fabrics",
      title: "Why Sustainable Fabrics Matter",
      date: "March 05, 2025",
      category: "SUSTAINABILITY",
      image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
      excerpt: "A deep dive into eco-conscious materials and how FutureWise chooses fabrics responsibly."
    },
    {
      slug: "fashion-trends-2025",
      title: "Top Fashion Trends for 2025",
      date: "February 26, 2025",
      category: "TRENDS",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
      excerpt: "From bold silhouettes to timeless classics — here’s what’s shaping fashion this year."
    }
  ];

  return (
    <main className="blog-page">
      {/* HERO */}
      <section className="blog-hero">
        <div className="container">
           <h1>Journal</h1>
           <p>Insights, inspiration, and stories from the world of fashion.</p>
        </div>
      </section>

      {/* LIST */}
      <section className="container blog-list">
        {posts.map((post) => (
          <article key={post.slug} className="blog-card">
            <Link to={`/blog/${post.slug}`} className="blog-image-wrapper">
               <img src={post.image} alt={post.title} />
            </Link>
            <div className="blog-content">
              <div className="blog-meta">
                <span className="category">{post.category}</span>
                <span className="divider">·</span>
                <span className="date">{post.date}</span>
              </div>
              <h2>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="read-more">
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}