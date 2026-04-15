import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; // Navbar stillari uchun ham import

const Navbar = () => {
  return (
    <header className="navbar-container">
      <div className="container nav-wrapper">
        <div className="logo">
          <Link to="/">Foodieland<span>.</span></Link>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about">About us</Link>
          <Link to="/admin">Admin</Link>
        </nav>
        <div className="social-media">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;