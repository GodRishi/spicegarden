import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin, Phone, ChefHat, Leaf, Flame, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../constants';

const Home: React.FC = () => {
  const signatures = MENU_ITEMS.filter(item => item.isSignature).slice(0, 3);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="overflow-hidden bg-spice-light dark:bg-spice-darker transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80"
            alt="Spice Garden Ambiance"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-spice-darker"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white pt-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mx-auto">
              <Award size={16} className="text-spice-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-spice-accent">Michelin Recommended 2024</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl md:text-7xl font-black leading-tight serif tracking-tight">
              Pure <span className="text-spice-accent">Alchemy</span><br /> of Spices
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed font-light">
              Where centuries of Indian heritage are distilled into modern culinary brilliance. Experience the art of flavor.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Link
                to="/menu"
                className="group relative bg-spice-accent text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest overflow-hidden transition-all hover:shadow-2xl hover:shadow-spice-accent/40"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Explore Menu
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>
              <Link
                to="/reservations"
                className="group relative bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest border border-white/20 transition-all hover:bg-white hover:text-spice-dark"
              >
                <span className="relative z-10">Secure a Table</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Info Bar - Clean & Minimal */}
      <div className="bg-spice-darker border-b border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-gray-400">
            <div className="flex items-center gap-4 group hover:text-spice-accent transition-colors cursor-default">
              <Clock size={20} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Daily: 12 PM — 11 PM</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-white/10"></div>
            <div className="flex items-center gap-4 group hover:text-spice-accent transition-colors cursor-default">
              <MapPin size={20} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">123 Culinary Blvd, NY</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-white/10"></div>
            <div className="flex items-center gap-4 group hover:text-spice-accent transition-colors cursor-default">
              <Phone size={20} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Section - Spacious & Readable */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-spice-accent/10 rounded-[2rem] -rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
                alt="Chef Preparing Food"
                className="relative rounded-[2rem] shadow-2xl w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-white dark:bg-spice-dark p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-spice-accent/10 rounded-full text-spice-accent">
                    <ChefHat size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold serif text-lg text-gray-900 dark:text-white">Amit Sharma</h4>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">Executive Chef</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 italic">"Cooking is an act of love, a way to share a part of yourself with the world."</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <span className="text-spice-accent font-bold uppercase tracking-[0.3em] text-xs">Our Philosophy</span>
                <h2 className="text-4xl md:text-6xl font-black serif text-gray-900 dark:text-white leading-tight">
                  Honoring the <span className="text-spice-accent">Grain</span> & the <span className="text-spice-accent">Flame</span>
                </h2>
              </div>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-loose font-light">
                We don't just cook Indian food; we translate the very essence of the Indian subcontinent into a sensory language. Every dish tells a story of heritage, innovation, and passion.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-spice-accent">
                    <Sparkles size={24} />
                    <h3 className="font-bold uppercase tracking-widest text-sm">Stone Ground</h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">Spices ground daily on granite millstones to preserve their volatile oils and potent aromas.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-spice-accent">
                    <Flame size={24} />
                    <h3 className="font-bold uppercase tracking-widest text-sm">Fire & Clay</h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">Authentic coal-fired tandoors reaching 900°F impart a distinct smokiness you can't replicate.</p>
                </div>
              </div>

              <div className="pt-8">
                <Link to="/gallery" className="inline-flex items-center gap-4 text-gray-900 dark:text-white font-bold uppercase tracking-widest group text-sm hover:text-spice-accent transition-colors">
                  <span className="border-b-2 border-spice-accent pb-1">Experience the Atmosphere</span>
                  <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Dishes - Clean Grid */}
      <section className="py-32 bg-white dark:bg-black transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 max-w-3xl mx-auto space-y-6">
            <span className="text-spice-accent font-bold uppercase tracking-[0.3em] text-xs">Curated Excellence</span>
            <h2 className="text-4xl md:text-6xl font-black serif text-gray-900 dark:text-white">Iconic Masterpieces</h2>
            <p className="text-gray-500 text-lg font-light leading-relaxed">
              A selection of our most celebrated creations, each a testament to our culinary journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {signatures.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] overflow-hidden rounded-[2rem] mb-8">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
                  <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full font-bold text-sm border border-white/20">
                    ${item.price}
                  </div>
                </div>
                <div className="space-y-3 text-center px-4">
                  <h3 className="text-2xl font-bold serif text-gray-900 dark:text-white group-hover:text-spice-accent transition-colors">{item.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{item.description}</p>
                  <div className="pt-4">
                    <Link to="/menu" className="text-xs font-bold uppercase tracking-widest text-spice-accent hover:text-amber-600 transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial - Minimal & Centered */}
      <section className="py-32 bg-spice-light dark:bg-spice-darker relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-spice-accent/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Star className="text-spice-accent mx-auto mb-10 fill-spice-accent" size={40} />
            <blockquote className="text-3xl md:text-5xl font-light serif leading-tight text-gray-900 dark:text-white mb-12">
              "An explosive revelation of flavor. Spice Garden doesn't just serve food; it serves memories carved in spice."
            </blockquote>
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-px bg-spice-accent"></div>
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-gray-500">The New York Times</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Bold & Simple */}
      <section className="py-32 bg-spice-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 space-y-10">
          <h2 className="text-5xl md:text-7xl font-black serif">Join our Table</h2>
          <p className="text-xl md:text-2xl opacity-90 font-light max-w-2xl mx-auto leading-relaxed">
            Whether it's an intimate date or a grand celebration, your seat is waiting.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Link to="/reservations" className="bg-white text-spice-accent px-12 py-5 rounded-full font-bold uppercase tracking-widest shadow-2xl hover:bg-gray-100 hover:scale-105 transition-all">
              Book a Reservation
            </Link>
            <Link to="/contact" className="bg-spice-darker text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest shadow-2xl hover:bg-black hover:scale-105 transition-all">
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
