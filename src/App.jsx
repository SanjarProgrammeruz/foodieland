import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Komponentlar va Sahifalar (Bularni keyin yaratasiz)
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipeDetail from './Recipies';
import Blog from './Blog';
import About from './About';
import Contact from './Contact';
import AdminPanel from './Adminn';

function App() {
  return (
    <Router>
      {/* Navbar har doim barcha sahifalarda ko'rinishi uchun 
        Routes'dan tashqarida, lekin Router'ning ichida turadi.
      */}
      <Navbar />

      {/* Sahifalar almashadigan qism */}
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Kelajakda boshqa sahifalarni shu yerga qo'shasiz, masalan:
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/blog" element={<Blog />} />
        */}
        <Route path="/recipes" element={<RecipeDetail/>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
      

      {/* Bu yerga Footer qo'shish ham mumkin */}
    </Router>
  );
}

export default App;