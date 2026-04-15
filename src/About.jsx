import React, { useState, useEffect } from 'react';
import { db } from './firebaseConfig';
import { collection, onSnapshot } from 'firebase/firestore';
import './App.css';

const About = () => {
  // Bazadagi retseptlar sonini hisoblash uchun state
  const [recipesCount, setRecipesCount] = useState(0);

  useEffect(() => {
    // Retseptlar sonini real-vaqtda olish
    const unsubscribe = onSnapshot(collection(db, "recipes"), (snapshot) => {
      setRecipesCount(snapshot.size); // Bazadagi hujjatlar soni
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="about-page">
      {/* 1. Hero Section */}
      <section className="about-hero container">
        <div className="about-hero-content">
          <h1>Everyone can be a <br /> chef in their own kitchen</h1>
          <p>
            Bizning platforma orqali har bir inson professional oshpazga aylanishi mumkin. 
            Hozirda bazamizda {recipesCount > 0 ? recipesCount : "ko'plab"} xilma-xil 
            va mazali retseptlar mavjud bo'lib, ular har kuni yangilanib boradi.
          </p>
        </div>
        <div className="about-hero-image">
          {/* Rasm yo'li loyihangizga qarab o'zgarishi mumkin */}
          <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000" alt="Our Team Cooking" />
        </div>
      </section>

      {/* 2. Mission & Content Section */}
      <section className="mission-section container">
        <div className="mission-grid">
          <div className="mission-text">
            <h2>Our Mission</h2>
            <p>
              Bizning maqsadimiz — sifatli va sog'lom taomlar retseptlarini hamma uchun ochiq 
              va tushunarli qilish. Har bir xonadonda mazali taomlar hidi anqib turishini xohlaymiz.
            </p>
          </div>
          <div className="mission-text">
            <h2>Our Vision</h2>
            <p>
              Kelajakda dunyodagi eng katta va ishonchli oshpazlik hamjamiyatiga aylanishni, 
              innovatsion texnologiyalar orqali ovqat pishirish jarayonini osonlashtirishni rejalashtirganmiz.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Stats / Highlights (Dinamik qism) */}
      <section className="about-stats container">
        <div className="stat-card">
          <h3>10M+</h3>
          <p>Happy Users</p>
        </div>
        <div className="stat-card">
          <h3>500+</h3>
          <p>Expert Chefs</p>
        </div>
        <div className="stat-card">
          {/* Bu raqam bazadagi retseptlar soniga qarab o'zgaradi */}
          <h3>{recipesCount}+</h3>
          <p>Live Recipes</p>
        </div>
      </section>

      {/* 4. Team / Culture Image */}
      <section className="culture-section container">
        <div className="culture-content">
          <div className="text-side">
            <h2>We are a team of <br /> foodies and creators</h2>
            <p>
              Biz shunchaki dasturchilar yoki oshpazlar emasmiz, biz taomni san'at darajasida 
              ko'radigan ijodkorlar jamoasimiz. Bizning platforma — sizning ijodingiz uchun maydon.
            </p>
          </div>
          <div className="img-side">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000" alt="Team Work" />
          </div>
        </div>
      </section>

      {/* 5. Newsletter (Subscription) */}
      <section className="newsletter-section container">
        <div className="newsletter-box">
          <h2>Deliciousness to your inbox</h2>
          <p>Eng so'nggi va qaynoq retseptlardan xabardor bo'lish uchun obuna bo'ling.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email address..." />
            <button className="btn-subscribe">Subscribe</button>
          </div>
          {/* Dekorativ rasmlar */}
          <div className="decor-icons">
             <span className="float-decor decor-right">🥗</span>
             <span className="float-decor decor-left">🍓</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;