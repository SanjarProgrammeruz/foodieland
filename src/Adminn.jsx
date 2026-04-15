import React, { useState, useEffect } from 'react';
import { db } from './firebaseConfig'; 
import { 
  collection, addDoc, deleteDoc, doc, 
  updateDoc, serverTimestamp, onSnapshot, query, orderBy 
} from 'firebase/firestore';
import { 
  Plus, Trash2, Edit3, Search, X, ChefHat, 
  Clock, Activity, Image as ImageIcon, Save 
} from 'lucide-react';
import './App.css'; 

const Adminn = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  // Universal form holati
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cookTime: '',
    calories: '',
    category: 'Breakfast',
    imageUrl: '', 
    ingredients: [''],
    steps: ['']
  });

  // --- 1. BARCHA SAHIFALAR UCHUN MA'LUMOTLARNI TORTISH ---
  useEffect(() => {
    const q = query(collection(db, "recipes"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setItems(data);
    });
    return () => unsub();
  }, []);

  // --- 2. RASMNI BASE64 GA O'GIRISH ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 800000) { 
        alert("Rasm juda katta (max 800KB)!");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, imageUrl: reader.result });
      reader.readAsDataURL(file);
    }
  };

  // --- 3. SAQLASH VA TAHRIRLASH ---
  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataPayload = {
        ...formData,
        updatedAt: serverTimestamp()
      };

      if (editMode) {
        await updateDoc(doc(db, "recipes", currentId), dataPayload);
      } else {
        await addDoc(collection(db, "recipes"), { ...dataPayload, createdAt: serverTimestamp() });
      }
      closeModal();
    } catch (err) {
      console.error("Xato:", err);
      alert("Xatolik yuz berdi!");
    }
    setLoading(false);
  };

  // --- 4. O'CHIRISH (Barcha pagelardan o'chadi) ---
  const handleDelete = async (id) => {
    if (window.confirm("Bu mahsulot barcha sahifalardan butunlay o'chiriladi. Rozimisiz?")) {
      await deleteDoc(doc(db, "recipes", id));
    }
  };

  const openEdit = (item) => {
    setEditMode(true);
    setCurrentId(item.id);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditMode(false);
    setFormData({
      title: '', description: '', cookTime: '', calories: '',
      category: 'Breakfast', imageUrl: '', ingredients: [''], steps: ['']
    });
  };

  return (
    <div className="admin-container">
      <div className="flex-header">
        <h1><ChefHat color="#FF6433" /> Admin Boshqaruv</h1>
        <div className="action-bar">
          <div className="search-box">
            <Search size={18} />
            <input placeholder="Qidirish..." onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} /> Qo'shish
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Mahsulot</th>
              <th>Kategoriya</th>
              <th>Vaqt/Kkal</th>
              <th className="text-right">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {items.filter(i => i.title.toLowerCase().includes(searchTerm.toLowerCase())).map(item => (
              <tr key={item.id}>
                <td className="flex items-center gap-3">
                  <img src={item.imageUrl} className="recipe-thumbnail" alt="" />
                  <span className="font-bold">{item.title}</span>
                </td>
                <td><span className="badge">{item.category}</span></td>
                <td>{item.cookTime} min / {item.calories} kcal</td>
                <td className="text-right">
                  <button onClick={() => openEdit(item)} className="btn-icon btn-edit"><Edit3 size={18}/></button>
                  <button onClick={() => handleDelete(item.id)} className="btn-icon btn-delete"><Trash2 size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content admin-scroll">
            <div className="modal-header">
              <h2>{editMode ? "Tahrirlash" : "Yangi Mahsulot"}</h2>
              <button onClick={closeModal}><X size={24}/></button>
            </div>
            <form onSubmit={handleSave} className="admin-form">
              <label>Nomi</label>
              <input className="form-input" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              
              <div className="grid-2">
                <div>
                  <label>Kategoriya</label>
                  <select className="form-input" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                    <option>Breakfast</option><option>Vegan</option><option>Meat</option><option>Dessert</option>
                  </select>
                </div>
                <div>
                  <label>Vaqt (min)</label>
                  <input type="number" className="form-input" value={formData.cookTime} onChange={e => setFormData({...formData, cookTime: e.target.value})} />
                </div>
              </div>

              <label>Rasm (Base64)</label>
              <div className="upload-zone">
                <input type="file" accept="image/*" onChange={handleImageChange} />
                {formData.imageUrl && <img src={formData.imageUrl} className="h-32 mx-auto rounded-lg" alt="preview" />}
                <p>Rasm tanlash uchun bosing</p>
              </div>

              <button type="submit" className="btn-primary btn-save" disabled={loading}>
                {loading ? "Saqlanmoqda..." : <><Save size={20}/> Bazada Yangilash</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Adminn;