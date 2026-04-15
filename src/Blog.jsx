import React, { useState } from 'react';
import './App.css';

const Blog = () => {
  // Maqolalar uchun mock ma'lumotlar
  const [articles] = useState([
    {
      id: 1,
      title: "Crochet Projects for Nurturing Your Creative Mind",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      author: "Wade Warren",
      date: "12 September 2022",
      authorImg: "https://randomuser.me/api/portraits/men/1.jpg",
      image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "10 Essential Tools for Every Professional Chef",
      excerpt: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
      author: "Jane Cooper",
      date: "10 September 2022",
      authorImg: "https://randomuser.me/api/portraits/women/2.jpg",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "The Ultimate Guide to Healthy Breakfast Smoothies",
      excerpt: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?",
      author: "Robert Fox",
      date: "08 September 2022",
      authorImg: "https://randomuser.me/api/portraits/men/3.jpg",
      image: "https://images.unsplash.com/photo-1573225342350-16731dd9bf3d?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "How to Grow Your Own Organic Herbs at Home",
      excerpt: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.",
      author: "Esther Howard",
      date: "05 September 2022",
      authorImg: "https://randomuser.me/api/portraits/women/4.jpg",
      image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop"
    }
  ]);

  const [tastyRecipes] = useState([
    { id: 1, title: "Chicken Meatball with Creamy Cheese", author: "Andreas Paula", img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=200" },
    { id: 2, title: "The Creamiest Creamy Chicken", author: "Andreas Paula", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=200" },
    { id: 3, title: "The Best Easy One Pot Chicken", author: "Andreas Paula", img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=200" }
  ]);

  return (
    <div className="blog-page">
      {/* 1. Header & Search Section */}
      <section className="blog-header container">
        <h1>Blog & Articles</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="search-wrapper">
          <input type="text" placeholder="Search article, news or recipe..." />
          <button className="search-btn">Search</button>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="blog-main container">
        <div className="blog-layout">
          
          {/* LEFT: Articles List */}
          <div className="articles-list">
            {articles.map((article) => (
              <div key={article.id} className="article-card">
                <div className="article-image">
                  <img src={article.image} alt={article.title} />
                </div>
                <div className="article-content">
                  <h2>{article.title}</h2>
                  <p>{article.excerpt}</p>
                  <div className="article-meta">
                    <div className="author-info">
                      <img src={article.authorImg} alt={article.author} className="author-img" />
                      <span className="author-name">{article.author}</span>
                    </div>
                    <div className="meta-divider"></div>
                    <span className="post-date">{article.date}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            <div className="pagination">
              <button className="page-num active">1</button>
              <button className="page-num">2</button>
              <button className="page-num">3</button>
              <button className="page-num">4</button>
              <button className="page-num">5</button>
              <button className="page-num next">
                <i className="fi fi-rr-angle-small-right"></i>
              </button>
            </div>
          </div>

          {/* RIGHT: Sidebar */}
          <aside className="blog-sidebar">
            <div className="tasty-recipes-widget">
              <h2 className="sidebar-title">Tasty Recipes</h2>
              <div className="sidebar-list">
                {tastyRecipes.map((recipe) => (
                  <div key={recipe.id} className="sidebar-item">
                    <img src={recipe.img} alt={recipe.title} />
                    <div className="sidebar-info">
                      <h4>{recipe.title}</h4>
                      <p>By {recipe.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar Ad Banner */}
            <div className="sidebar-ad">
              <div className="ad-content">
                <p>Don't forget to eat healthy food</p>
                <img src="/assets/salad-ad.png" alt="Healthy Food" />
                <span className="ad-link">www.foodieland.com</span>
              </div>
            </div>
          </aside>

        </div>
      </section>

      {/* 3. Newsletter Section (Reuseable) */}
      <section className="newsletter-section container">
        <div className="newsletter-box">
          <h2>Deliciousness to your inbox</h2>
          <p>Lorem ipsum dolor sit amet, consecteturidividunt ut labore et dolore magna aliqua.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email address..." />
            <button>Subscribe</button>
          </div>
          {/* Floating decorations as seen in your previous images */}
          <img src="/assets/photo-plate.png" className="float-decor decor-right" alt="" />
          <img src="/assets/photo-leaves.png" className="float-decor decor-left" alt="" />
        </div>
      </section>
    </div>
  );
};

export default Blog;