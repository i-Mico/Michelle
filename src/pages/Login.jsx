import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Login.css';

export default function Login() {
  return (
    <main className="login-page">
      <div className="login-container">
        <h1>Login</h1>
        <p className="subtitle">Please enter your e-mail and password:</p>

        <form className="login-form">
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          
          <button type="submit" className="btn-login">Login</button>
          
          <div className="login-links">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
        </form>

        <div className="new-customer">
          <h3>New Customer?</h3>
          <p>Create an account for early access to new arrivals and easier checkout.</p>
          <button className="btn-create">Create Account</button>
        </div>
      </div>
    </main>
  );
}