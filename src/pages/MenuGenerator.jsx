import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Palette, Image as ImageIcon, ChefHat, Star } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './MenuGenerator.css';

const FOOD_IMAGES = {
  Italian: {
    Starters: [
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=300&q=80',
      'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=300&q=80',
    ],
    "Main Course": [
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=300&q=80',
      'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&q=80',
    ],
    Desserts: [
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&q=80',
    ]
  },
  Mexican: {
    Starters: [
      'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=300&q=80',
      'https://images.unsplash.com/photo-1582169505937-b9992bd01ed9?w=300&q=80',
    ],
    "Main Course": [
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&q=80',
      'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&q=80',
    ],
    Desserts: [
      'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=300&q=80',
    ]
  },
  Indian: {
    Starters: [
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&q=80',
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80',
    ],
    "Main Course": [
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80',
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&q=80',
    ],
    Desserts: [
      'https://images.unsplash.com/photo-1666190094762-5dc0aa074cfc?w=300&q=80',
    ]
  },
  Japanese: {
    Starters: [
      'https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&q=80',
      'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=300&q=80',
    ],
    "Main Course": [
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&q=80',
      'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=300&q=80',
    ],
    Desserts: [
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&q=80',
    ]
  },
  American: {
    Starters: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80',
      'https://images.unsplash.com/photo-1562967914-608f82629710?w=300&q=80',
    ],
    "Main Course": [
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&q=80',
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&q=80',
    ],
    Desserts: [
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&q=80',
    ]
  }
};

const MOCK_AI_DATA = {
  Mexican: {
    Starters: [
      { name: 'Guacamole El Sol', desc: 'Freshly mashed avocados with lime, cilantro, and heirloom tomatoes', price: '$8' },
      { name: 'Queso Fundido', desc: 'Melted Oaxaca cheese with house-made chorizo, served with tortilla chips', price: '$10' }
    ],
    "Main Course": [
      { name: 'Fajitas Supremos', desc: 'Sizzling steak or chicken with roasted peppers, onions & fresh tortillas', price: '$22' },
      { name: 'Enchiladas Verde', desc: 'Three corn tortillas rolled with braised chicken, green tomatillo sauce', price: '$18' }
    ],
    Desserts: [
      { name: 'Churros Locos', desc: 'Crispy dough pastry dusted with cinnamon sugar, dark chocolate dip', price: '$7' }
    ]
  },
  Italian: {
    Starters: [
      { name: 'Bruschetta Romana', desc: 'Grilled artisan bread with garlic, vine-ripened tomatoes, and fresh basil', price: '$9' },
      { name: 'Calamari Fritti', desc: 'Lightly breaded and fried squid rings with spicy marinara sauce', price: '$12' }
    ],
    "Main Course": [
      { name: 'Truffle Mushroom Risotto', desc: 'Arborio rice slow-cooked with wild mushrooms and truffle oil drizzle', price: '$24' },
      { name: 'Spaghetti Carbonara', desc: 'Classic Roman pasta with pancetta, farm egg, and pecorino romano', price: '$19' }
    ],
    Desserts: [
      { name: 'Tiramisu Classico', desc: 'Espresso-soaked ladyfingers layered with mascarpone cream and cocoa', price: '$9' }
    ]
  },
  Indian: {
    Starters: [
      { name: 'Samosa Chaat', desc: 'Crispy pastry filled with spiced potatoes, topped with tangy chutneys', price: '$8' },
      { name: 'Tandoori Paneer Tikka', desc: 'Marinated cottage cheese grilled in a clay oven with bell peppers', price: '$11' }
    ],
    "Main Course": [
      { name: 'Butter Chicken', desc: 'Tender chicken in creamy tomato gravy with fragrant spices & butter', price: '$18' },
      { name: 'Lamb Biryani', desc: 'Slow-cooked lamb layered with aromatic basmati rice and saffron', price: '$22' }
    ],
    Desserts: [
      { name: 'Gulab Jamun', desc: 'Golden milk dough balls soaked in rose-flavored cardamom syrup', price: '$7' }
    ]
  },
  Japanese: {
    Starters: [
      { name: 'Edamame Truffle', desc: 'Steamed soybeans tossed with truffle salt and sesame oil', price: '$7' },
      { name: 'Gyoza Platter', desc: 'Pan-fried pork dumplings with ponzu dipping sauce', price: '$10' }
    ],
    "Main Course": [
      { name: 'Wagyu Donburi', desc: 'Premium wagyu beef slices over seasoned rice with onsen egg', price: '$32' },
      { name: 'Salmon Sashimi Deluxe', desc: 'Fresh Atlantic salmon served with wasabi, ginger, and soy sauce', price: '$26' }
    ],
    Desserts: [
      { name: 'Matcha Lava Cake', desc: 'Warm matcha cake with molten white chocolate center', price: '$10' }
    ]
  },
  American: {
    Starters: [
      { name: 'Classic Burger Sliders', desc: 'Three mini Angus beef burgers with cheddar and special sauce', price: '$12' },
      { name: 'Buffalo Wings', desc: 'Crispy chicken wings tossed in spicy buffalo sauce with ranch dip', price: '$11' }
    ],
    "Main Course": [
      { name: 'Ribeye Steak', desc: 'Prime 12oz ribeye grilled to perfection with garlic herb butter', price: '$38' },
      { name: 'BBQ Pulled Pork', desc: 'Slow-smoked pork shoulder with house BBQ sauce and coleslaw', price: '$22' }
    ],
    Desserts: [
      { name: 'New York Cheesecake', desc: 'Creamy classic cheesecake with berry compote and whipped cream', price: '$9' }
    ]
  }
};

const templates = [
  { id: 'modern', name: '🌙 Modern Dark', bg: '#1a1008', color: '#fef3e2', accent: '#f97316' },
  { id: 'classic', name: '☀️ Classic White', bg: '#fffbf5', color: '#2a1c0e', accent: '#ea580c' },
  { id: 'elegant', name: '✨ Elegant Gold', bg: '#1c1510', color: '#f5e6d3', accent: '#d4a574' },
];

const MenuGenerator = () => {
  const menuRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "La Bella Vita",
    cuisine: "Italian",
    categories: "Starters, Main Course, Desserts"
  });
  
  const [menuData, setMenuData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState(templates[0]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const selectedData = MOCK_AI_DATA[formData.cuisine] || MOCK_AI_DATA['Italian'];
      const selectedImages = FOOD_IMAGES[formData.cuisine] || FOOD_IMAGES['Italian'];
      
      const newMenu = {
        restaurantName: formData.name,
        sections: Object.keys(selectedData).map(category => ({
          title: category,
          items: selectedData[category].map((item, idx) => ({
            ...item,
            image: selectedImages[category]?.[idx] || null
          }))
        }))
      };
      
      setMenuData(newMenu);
      setIsGenerating(false);
    }, 1800);
  };

  const handleDownloadPDF = async () => {
    if (!menuRef.current) return;
    
    try {
      const canvas = await html2canvas(menuRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${formData.name.replace(/\s+/g, '_')}_Menu.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF", err);
    }
  };

  return (
    <div className="page-wrapper menu-generator-page">
      <div className="container generator-layout">
        
        {/* Left Side: Controls */}
        <div className="generator-controls glass-panel">
          <div className="controls-header">
            <ChefHat size={24} color="var(--accent-primary)" />
            <h2>AI Menu Studio</h2>
          </div>
          
          <div className="form-group">
            <label>Restaurant Name</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. La Bella Vita"
            />
          </div>
          
          <div className="form-group">
            <label>Cuisine Type</label>
            <select 
              value={formData.cuisine}
              onChange={(e) => setFormData({...formData, cuisine: e.target.value})}
            >
              <option value="Italian">🇮🇹 Italian</option>
              <option value="Mexican">🇲🇽 Mexican</option>
              <option value="Indian">🇮🇳 Indian</option>
              <option value="Japanese">🇯🇵 Japanese</option>
              <option value="American">🇺🇸 American</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Menu Categories</label>
            <input 
              type="text" 
              value={formData.categories} 
              onChange={(e) => setFormData({...formData, categories: e.target.value})}
              placeholder="Starters, Main Course, Desserts"
            />
          </div>
          
          <button 
            className="btn-primary w-full generate-btn" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            <Sparkles size={18} />
            {isGenerating ? 'Crafting Your Menu...' : 'Generate Smart Menu'}
          </button>
          
          {menuData && (
            <div className="template-selector animate-fade-in">
              <label><Palette size={16}/> Design Template</label>
              <div className="template-options">
                {templates.map(t => (
                  <button 
                    key={t.id}
                    className={`template-btn ${activeTemplate.id === t.id ? 'active' : ''}`}
                    onClick={() => setActiveTemplate(t)}
                    style={{ background: t.bg, color: t.color, border: `1px solid ${t.accent}30` }}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
              
              <button className="btn-primary w-full" onClick={handleDownloadPDF} style={{marginTop: 'var(--spacing-4)'}}>
                <Download size={18} /> Download PDF
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Preview */}
        <div className="generator-preview">
          {!menuData && !isGenerating && (
            <div className="empty-preview glass-panel">
              <div className="empty-icon">
                <ImageIcon size={48} color="var(--accent-primary)" />
              </div>
              <h3>Your Menu Awaits</h3>
              <p>Select a cuisine, customize your restaurant details, and tap "Generate Smart Menu" to create a stunning menu with delicious food images.</p>
            </div>
          )}
          
          {isGenerating && (
            <div className="loading-preview glass-panel">
              <div className="spinner"></div>
              <h3>Crafting Your Menu</h3>
              <p>Our AI is selecting dishes, generating descriptions, and pairing beautiful food photography...</p>
            </div>
          )}
          
          {menuData && !isGenerating && (
            <motion.div 
              className="menu-canvas"
              ref={menuRef}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: activeTemplate.bg,
                color: activeTemplate.color
              }}
            >
              <div className="menu-header-area">
                <h1 className="menu-header" style={{ color: activeTemplate.accent }}>{menuData.restaurantName}</h1>
                <div className="menu-divider" style={{ background: activeTemplate.accent }}></div>
                <p className="menu-tagline">Curated by AI • Inspired by Tradition</p>
              </div>
              
              <div className="menu-sections">
                {menuData.sections.map((section, idx) => (
                  <div key={idx} className="menu-section">
                    <h2 className="section-title" style={{ borderColor: `${activeTemplate.accent}50`, color: activeTemplate.accent }}>
                      {section.title}
                    </h2>
                    <div className="menu-items">
                      {section.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="menu-item-card">
                          {item.image && (
                            <div className="menu-item-image">
                              <img src={item.image} alt={item.name} crossOrigin="anonymous" />
                            </div>
                          )}
                          <div className="menu-item-details">
                            <div className="item-header">
                              <span className="item-name">{item.name}</span>
                              <span className="item-dots"></span>
                              <span className="item-price" style={{ color: activeTemplate.accent }}>{item.price}</span>
                            </div>
                            <p className="item-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="menu-footer" style={{ borderColor: `${activeTemplate.accent}30` }}>
                <Star size={16} style={{ color: activeTemplate.accent }} />
                <span>Thank you for dining with {menuData.restaurantName}</span>
                <Star size={16} style={{ color: activeTemplate.accent }} />
              </div>
            </motion.div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default MenuGenerator;
