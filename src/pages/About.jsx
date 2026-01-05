import React from 'react';
import '../styles/About.css';

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-content">
          <h1>Designed for<br/>Longevity</h1>
        </div>
      </section>

      <section className="container about-story">
        <div className="story-image">
           <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80" alt="Atelier" />
        </div>
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            Founded in 2025, MICHELLE was born from a desire to slow down the fashion cycle. 
            We believe in creating pieces that are not just worn, but lived in.
          </p>
          <p>
            Every stitch is intentional, every fabric chosen for its texture and durability. 
            We champion the "less is more" philosophy, curating a wardrobe that transcends seasons.
          </p>
          <div className="signature">Michelle & Co.</div>
        </div>
      </section>
    </main>
  );
}