import React, { useState } from 'react';
import './App.css';

const RecipeDetail = () => {
  const [activeStep, setActiveStep] = useState(null);

  const ingredients = {
    main: [
      "Lorem ipsum dolor sit amet",
      "Lorem ipsum dolor sit amet",
      "Lorem ipsum dolor sit amet",
      "Lorem ipsum dolor sit amet",
      "Lorem ipsum dolor sit amet"
    ],
    sauce: [
      "Lorem ipsum dolor sit amet",
      "Lorem ipsum dolor sit amet",
      "Lorem ipsum dolor sit amet"
    ]
  };

  const otherRecipes = [
    { id: 1, title: "Chicken Meatball with Creamy Chees...", author: "Andreas Paula", img: "/meatball.jpg" },
    { id: 2, title: "The Creamiest Creamy Chicken an...", author: "Andreas Paula", img: "/pasta.jpg" },
    { id: 3, title: "The Best Easy One Pot Chicken and Rice", author: "Andreas Paula", img: "/rice.jpg" }
  ];

  return (
    <div className="recipe-page">
      {/* HEADER SECTION */}
      <header className="recipe-header container">
        <div className="header-left">
          <h1 className="main-title">Health Japanese Fried Rice</h1>
          <div className="meta-info">
            <div className="author-box">
              <img src="/chef-avatar.jpg" alt="John Smith" />
              <div>
                <p className="author-name">John Smith</p>
                <p className="date">15 March 2022</p>
              </div>
            </div>
            <div className="divider"></div>
            <div className="time-info">
              <i className="fi fi-rr-stopwatch"></i>
              <div>
                <p className="label">PREP TIME</p>
                <p className="value">15 Minutes</p>
              </div>
            </div>
            <div className="time-info">
              <i className="fi fi-rr-stopwatch"></i>
              <div>
                <p className="label">COOK TIME</p>
                <p className="value">15 Minutes</p>
              </div>
            </div>
            <div className="category-info">
              <i className="fi fi-rr-restaurant"></i>
              <p className="value">Chicken</p>
            </div>
          </div>
        </div>
        <div className="header-right">
          <button className="icon-btn"><i className="fi fi-rr-print"></i> PRINT</button>
          <button className="icon-btn"><i className="fi fi-rr-share"></i> SHARE</button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="recipe-hero container">
        <div className="main-video-container">
          <img src="/fried-rice-large.jpg" alt="Japanese Fried Rice" className="hero-img" />
          <button className="play-button">
            <div className="play-icon"></div>
          </button>
        </div>
        <div className="nutrition-card">
          <h3>Nutrition Information</h3>
          <div className="nutrition-list">
            <div className="n-item"><span>Calories</span> <strong>219.9 kcal</strong></div>
            <div className="n-item"><span>Total Fat</span> <strong>10.7 g</strong></div>
            <div className="n-item"><span>Protein</span> <strong>7.9 g</strong></div>
            <div className="n-item"><span>Carbohydrate</span> <strong>22.3 g</strong></div>
            <div className="n-item"><span>Cholesterol</span> <strong>37.4 mg</strong></div>
          </div>
          <p className="n-footer">
            adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      <section className="recipe-body container">
        <p className="intro-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>

        <div className="main-grid">
          {/* LEFT: INGREDIENTS & DIRECTIONS */}
          <div className="recipe-left">
            <div className="ingredients-section">
              <h2>Ingredients</h2>
              <h3>For main dish</h3>
              <div className="checklist">
                {ingredients.main.map((item, index) => (
                  <label key={index} className="check-item">
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                    <span className="text">{item}</span>
                  </label>
                ))}
              </div>

              <h3 className="mt-40">For the sauce</h3>
              <div className="checklist">
                {ingredients.sauce.map((item, index) => (
                  <label key={index} className="check-item">
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                    <span className="text">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="directions-section">
              <h2>Directions</h2>
              {[1, 2, 3].map((step) => (
                <div key={step} className={`step-item ${activeStep === step ? 'active' : ''}`}>
                  <div className="step-header">
                    <div className="step-number" onClick={() => setActiveStep(step)}>
                      {step}. Lorem ipsum dolor sit amet
                    </div>
                  </div>
                  <div className="step-content">
                    <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.</p>
                    {step === 2 && <img src="/cooking-process.jpg" alt="Cooking" className="step-img" />}
                    <p>Magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: SIDEBAR */}
          <aside className="recipe-sidebar">
            <div className="other-recipes">
              <h2>Other Recipe</h2>
              {otherRecipes.map(item => (
                <div key={item.id} className="mini-recipe-card">
                  <img src={item.img} alt={item.title} />
                  <div className="mini-info">
                    <h4>{item.title}</h4>
                    <p>By {item.author}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="ad-banner">
              <p>Don't forget to eat healthy food</p>
              <img src="/salad-ad.png" alt="Ad" />
              <span>www.foodieland.com</span>
            </div>
          </aside>
        </div>
      </section>

      {/* SUBSCRIBE SECTION */}
      <section className="subscribe-banner container">
        <div className="sub-content">
          <h2>Deliciousness to your inbox</h2>
          <p>Lorem ipsum dolor sit amet, consecteturidividunt ut labore et dolore magna aliqua.</p>
          <div className="sub-form">
            <input type="email" placeholder="Your email address..." />
            <button>Subscribe</button>
          </div>
        </div>
        <img src="/leaves-decor.png" className="decor-left" alt="" />
        <img src="/salad-decor.png" className="decor-right" alt="" />
      </section>
    </div>
  );
};

export default RecipeDetail;