import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../firebaseConfig'; // Firebase ulanishingiz
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import '../App.css';

const Home = () => {
  // --- STATE-LAR (BAZADAN KELADIGAN MA'LUMOTLAR UCHUN) ---
  const [dbRecipes, setDbRecipes] = useState([]);

  const categories = [
    { id: 1, name: 'Breakfast', img: 'https://cdn-icons-png.flaticon.com/512/806/806557.png', bg: '#7082461a' },
    { id: 2, name: 'Vegan', img: 'https://cdn-icons-png.flaticon.com/512/2329/2329888.png', bg: '#6cc63f1a' },
    { id: 3, name: 'Meat', img: 'https://cdn-icons-png.flaticon.com/512/1046/1046769.png', bg: '#cc261b1a' },
    { id: 4, name: 'Dessert', img: 'https://cdn-icons-png.flaticon.com/512/992/992717.png', bg: '#f09e001a' },
    { id: 5, name: 'Lunch', img: 'https://cdn-icons-png.flaticon.com/512/2713/2713931.png', bg: '#0000000d' },
    { id: 6, name: 'Chocolate', img: 'https://cdn-icons-png.flaticon.com/512/649/649731.png', bg: '#cc261b1a' },
  ];

  // --- BAZADAN MA'LUMOTLARNI REAL-TIME OLISH ---
  useEffect(() => {
    const q = query(collection(db, "recipes"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const recipesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDbRecipes(recipesData);
    });

    return () => unsubscribe(); // Sahifadan chiqib ketganda ulanishni uzish
  }, []);

  // Ma'lumotlarni ikkiga bo'lamiz (dizaynga ko'ra)
  const firstBatch = dbRecipes.slice(0, 5); // Birinchi 5 ta retsept
  const secondBatch = dbRecipes.slice(5);    // Qolgan barcha retseptlar

  return (
    <div className="home-wrapper">
      {/* 1. HERO SECTION */}
      <section className="container hero-section">
        <div className="hero-card">
          <div className="hero-content">
            <div className="badge-hot">
              <img src="https://cdn-icons-png.flaticon.com/512/3557/3557044.png" width="20" alt="fire" />
              Hot Recipes
            </div>
            <h1 className="hero-title">Spicy delicious chicken wings</h1>
            <p className="hero-description">Admin panel orqali qo'shilgan eng so'nggi retseptlarni pastda ko'rishingiz mumkin.</p>
            <div className="hero-meta">
              <span className="meta-item"><i className="far fa-clock"></i> 30 Minutes</span>
              <span className="meta-item"><i className="fas fa-utensils"></i> Chicken</span>
            </div>
            <div className="hero-footer">
              <div className="author">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="author" />
                <div className="author-info"><p className="author-name">John Smith</p><p className="post-date">15 March 2026</p></div>
              </div>
              <button className="btn-view">View Recipes <i className="fas fa-play-circle"></i></button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="handpicked-badge">
              <img src="https://img.freepik.com/premium-photo/png-thumbs-up-sticker-white-border-transparent-background_53876-961287.jpg?semt=ais_hybrid&w=740&q=80" alt="Badge" />
            </div>
            <img src="https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Instant-Pot-Chicken-Curry-Recipe.jpg" className="main-hero-img" alt="Hero" />
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="container categories-section">
        <div className="section-header">
          <h2>Categories</h2>
          <button className="btn-secondary">View All Categories</button>
        </div>
        <div className="categories-grid">
          {categories.map(cat => (
            <div key={cat.id} className="category-card" style={{ background: cat.bg }}>
              <img src={cat.img} alt={cat.name} />
              <p>{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MAIN RECIPES SECTION (Bazadan kelayotgan birinchi qism) */}
      <section className="container recipes-section">
        <div className="recipes-header">
          <h2>Simple and tasty recipes</h2>
          <p>Admin panel orqali boshqariladigan jonli retseptlar ro'yxati</p>
        </div>
        <div className="recipes-grid">
          {firstBatch.map(recipe => (
            <div key={recipe.id} className="recipe-card">
              <div className="recipe-img-container">
                <img src={recipe.imageUrl || 'https://via.placeholder.com/500'} alt={recipe.title} />
                <button className="like-btn"><i className="far fa-heart"></i></button>
              </div>
              <h3>{recipe.title}</h3>
              <div className="recipe-meta-bottom">
                <span><i className="far fa-clock"></i> {recipe.cookTime} min</span>
                <span><i className="fas fa-utensils"></i> {recipe.category}</span>
              </div>
            </div>
          ))}
          
          {/* Reklama kartasi o'zgarmaydi */}
          <div className="ads-card">
            <p className="ads-text">Don't forget to eat healthy food</p>
            <img className='imgg' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9px1z3NNwc8-lH6CFC_IXJ19Q5ms_HxlDOQ&s" alt="Ads" />
            <span className="ads-link">www.foodieland.com</span>
          </div>
        </div>
      </section>

      {/* 4. CHEF SECTION */}
      <section className="container chef-section">
        <div className="chef-content">
          <h2>Everyone can be a chef in their own kitchen</h2>
          <p>Siz o'z oshxonangizda ham professional bo'la olasiz. Bizning yangi retseptlar bilan sinab ko'ring.</p>
          <button className="btn-dark">Learn More</button>
        </div>
        <div className="chef-image">
          <div className="floating-item item-1">🥩</div>
          <div className="floating-item item-2">🧅</div>
          <div className="floating-item item-3">🥬</div>
          <div className="floating-item item-4">🍅</div>
          <img src="https://thumbs.dreamstime.com/b/female-chef-presenting-food-14985514.jpg" alt="Chef" />
        </div>
      </section>

      {/* 5. INSTAGRAM SECTION */}
      <section className="instagram-section">
        <div className="container">
          <div className="instagram-header">
            <h2>Check out @foodieland on Instagram</h2>
          </div>
          <div className="instagram-grid">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="insta-post">
                <img src={`https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&sig=${i}`} alt="Insta" />
              </div>
            ))}
          </div>
          <button className="btn-dark btn-insta">Visit Our Instagram <i className="fab fa-instagram"></i></button>
        </div>
      </section>

      {/* 6. MORE RECIPES SECTION (Bazadan kelayotgan qolgan barcha retseptlar) */}
      <section className="container recipes-section">
        <div className="section-header">
          <h2>Try this delicious recipe to make your day</h2>
        </div>
        <div className="recipes-grid">
          {secondBatch.length > 0 ? (
            secondBatch.map(recipe => (
              <div key={recipe.id} className="recipe-card">
                <div className="recipe-img-container">
                  <img src={recipe.imageUrl} alt={recipe.title} />
                  <button className="like-btn"><i className="far fa-heart"></i></button>
                </div>
                <h3>{recipe.title}</h3>
                <div className="recipe-meta-bottom">
                  <span><i className="far fa-clock"></i> {recipe.cookTime} min</span>
                  <span><i className="fas fa-utensils"></i> {recipe.category}</span>
                </div>
              </div>
            ))
          ) : (
            <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '20px', color: '#999' }}>
              Qolgan retseptlar Admin panel orqali qo'shilishi bilan shu yerda ko'rinadi.
            </p>
          )}
        </div>
      </section>

      {/* 7. SUBSCRIBE SECTION */}
      <section className="container subscribe-section">
        <div className="subscribe-box">
          <div className="decor decor-1">🥗</div>
          <div className="decor decor-2">🍓</div>
          <h2>Deliciousness to your inbox</h2>
          <div className="subscribe-form">
            <input type="email" placeholder="Your email address..." />
            <button className="btn-subscribe">Subscribe</button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER SECTION */}
      <footer className="footer-container">
        <div className="footer-top">
          <div className="footer-logo-side">
            <div className="logo">
              <Link to="/">Foodieland<span>.</span></Link>
            </div>
            <p>© 2026 - Marjina tomonidan ishlab chiqildi.</p>
          </div>
          <nav className="footer-nav">
            <Link to="/recipes">Recipes</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About us</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="copy-text">© 2026 Foodieland. Admin orqali boshqariladi.</p>
          <div className="footer-socials">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;