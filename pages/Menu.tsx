import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category } from '../types';
import { Leaf, Flame, Sparkles, Award, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const categories: Category[] = ['Starters', 'Main Course', 'Desserts', 'Beverages'];

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    
    // Add Title
    doc.setFontSize(22);
    doc.text('Spice Garden Menu', 105, 20, { align: 'center' });
    
    // Add Subtitle
    doc.setFontSize(12);
    doc.text('A curated journey through the regional kitchens of India.', 105, 30, { align: 'center' });

    let yPos = 40;

    categories.forEach((category) => {
      const items = MENU_ITEMS.filter(item => item.category === category);
      
      if (items.length > 0) {
        // Category Header
        doc.setFontSize(16);
        doc.setTextColor(234, 88, 12); // Spice accent color (approx)
        doc.text(category, 14, yPos);
        yPos += 5;

        // Table for this category
        autoTable(doc, {
          startY: yPos,
          head: [['Name', 'Description', 'Price']],
          body: items.map(item => [
            item.name + (item.isSignature ? ' (Chef\'s Choice)' : ''),
            item.description,
            `$${item.price.toFixed(2)}`
          ]),
          theme: 'grid',
          headStyles: { fillColor: [234, 88, 12] },
          columnStyles: {
            0: { fontStyle: 'bold', cellWidth: 50 },
            1: { cellWidth: 'auto' },
            2: { halign: 'right', cellWidth: 25 }
          },
          margin: { top: 10 },
          didDrawPage: (data) => {
            // Reset yPos for next category if page break happened
            yPos = data.cursor.y + 15;
          }
        });
        
        // Update yPos after table
        // @ts-ignore - lastAutoTable is added by the plugin
        yPos = doc.lastAutoTable.finalY + 15;
      }
    });

    doc.save('Spice-Garden-Menu.pdf');
  };

  return (
    <div className="pt-24 min-h-screen bg-spice-light dark:bg-spice-darker transition-colors duration-500 pb-32">
      {/* Header - Minimal & Bold */}
      <div className="bg-spice-darker text-white pt-32 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-b from-spice-darker/50 to-spice-darker"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black serif leading-none tracking-tight"
          >
            Our <span className="text-spice-accent">Menu</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed"
          >
            A curated journey through the regional kitchens of India.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-8 pt-8 text-gray-400"
          >
             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
               <Leaf className="text-green-500" size={16} /> <span>Organic</span>
             </div>
             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
               <Flame className="text-red-500" size={16} /> <span>Spicy</span>
             </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        {/* Filters - Floating & Clean */}
        <div className="flex flex-wrap justify-center gap-4 mb-24">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory('All')}
            className={`px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-lg ${
              activeCategory === 'All' ? 'bg-spice-accent text-white' : 'bg-white dark:bg-spice-dark text-gray-500 hover:text-spice-accent'
            }`}
          >
            All
          </motion.button>
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-lg ${
                activeCategory === cat ? 'bg-spice-accent text-white' : 'bg-white dark:bg-spice-dark text-gray-500 hover:text-spice-accent'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Menu Grid - Spacious */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id} 
                className="group flex flex-col space-y-6"
              >
                <div className="relative h-[450px] overflow-hidden rounded-[2rem] shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
                    <span className="text-white font-bold text-sm">${item.price.toFixed(2)}</span>
                  </div>
                  {item.isSignature && (
                    <div className="absolute top-6 left-6 bg-spice-accent text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                      <Award size={12} /> Chef's Choice
                    </div>
                  )}
                </div>
                
                <div className="space-y-4 px-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white serif leading-tight group-hover:text-spice-accent transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex space-x-2 shrink-0 pt-1">
                      {item.isVeg && <Leaf size={18} className="text-green-500" title="Vegetarian" />}
                      {item.isSpicy && <Flame size={18} className="text-red-500" title="Spicy" />}
                    </div>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-base leading-loose font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dietary Note - Minimal */}
        <div className="mt-32 text-center space-y-8 max-w-3xl mx-auto border-t border-gray-200 dark:border-white/5 pt-16">
          <h4 className="text-2xl font-bold serif text-gray-900 dark:text-white">Dietary Information</h4>
          <p className="text-gray-500 text-lg leading-relaxed font-light">
            Please inform your server of any allergies. All our meats are locally sourced and certified Halal.
          </p>
          <div className="flex justify-center gap-6">
             <button 
               onClick={handleDownloadPDF}
               className="text-spice-accent font-bold uppercase tracking-widest text-xs hover:underline underline-offset-4"
             >
               Download PDF Menu
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
