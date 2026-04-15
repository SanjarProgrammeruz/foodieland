import React, { useState, useEffect } from 'react';
import { db } from './firebaseConfig';
import { collection, addDoc, onSnapshot, query, limit, serverTimestamp } from 'firebase/firestore';
import './App.css';

const Contact = () => {
  // State-lar
  const [dbRecipes, setDbRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    enquiryType: 'Advertising',
    message: ''
  });

  // Sahifa yuklanganda tepaga chiqish va bazadan 4 ta retsept tortish
  useEffect(() => {
    window.scrollTo(0, 0);

    // Faqat 4 ta eng yangi retseptni ko'rsatish
    const q = query(collection(db, "recipes"), limit(4));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDbRecipes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, []);

  // --- FORM BILAN ISHLASH (Xabar yuborish) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // "messages" degan kolleksiyaga foydalanuvchi xabarini saqlash
      await addDoc(collection(db, "messages"), {
        ...formData,
        createdAt: serverTimestamp()
      });
      alert("Xabaringiz yuborildi! Tez orada javob beramiz.");
      setFormData({ name: '', email: '', subject: '', enquiryType: 'Advertising', message: '' });
    } catch (error) {
      console.error("Xato:", error);
      alert("Xabar yuborishda xatolik yuz berdi.");
    }
    setLoading(false);
  };

  return (
    <div className="contact-page animate-fadeIn">
      {/* SECTION 1: CONTACT FORM */}
      <section className="contact-hero container">
        <h1 className="contact-title">Contact Us</h1>
        <div className="contact-grid">
          <div className="contact-image-container">
            <div className="chef-bg-glow"></div>
            <img 
              src="https://cdni.iconscout.com/illustration/premium/thumb/chef-preparing-food-illustration-download-in-svg-png-gif-file-formats--cooking-professional-pack-people-illustrations-5264875.png" 
              alt="Chef" 
              className="floating-chef"
            />
          </div>

          <div className="contact-form-wrapper">
            <form className="modern-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="input-box">
                  <label>NAME</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name..." 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="input-box">
                  <label>EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    placeholder="Your email address..." 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="input-box">
                  <label>SUBJECT</label>
                  <input 
                    type="text" 
                    placeholder="Enter subject..." 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  />
                </div>
                <div className="input-box">
                  <label>ENQUIRY TYPE</label>
                  <select 
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({...formData, enquiryType: e.target.value})}
                  >
                    <option>Advertising</option>
                    <option>Partnership</option>
                    <option>Support</option>
                  </select>
                </div>
              </div>

              <div className="input-box full">
                <label>MESSAGES</label>
                <textarea 
                  placeholder="Enter your messages..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-animation-btn" disabled={loading}>
                <span>{loading ? "Sending..." : "Submit"}</span>
                <div className="btn-blob"></div>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 2: NEWSLETTER */}
      <section className="newsletter-section container">
        <div className="newsletter-banner">
          <div className="newsletter-content">
            <h2>Deliciousness to your inbox</h2>
            <p>Eng mazali retseptlar va yangiliklarni birinchilardan bo'lib oling.</p>
            <div className="sub-input-group">
              <input type="email" placeholder="Your email address..." />
              <button className="black-btn">Subscribe</button>
            </div>
          </div>
          <img src="https://www.freeiconspng.com/uploads/salad-png-20.png" className="abs-decor left-decor" alt="" />
          <img src="https://static.vecteezy.com/system/resources/previews/022/825/581/original/fresh-salad-on-transparent-background-ai-generated-free-png.png" className="abs-decor right-decor" alt="" />
        </div>
      </section>

    
    </div>
  );
};

export default Contact;