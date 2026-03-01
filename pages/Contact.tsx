import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle, Clock, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen bg-spice-light dark:bg-spice-darker transition-colors duration-500 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black serif text-gray-900 dark:text-white"
          >
            Connect <span className="text-spice-accent">With Us</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed"
          >
            We value the human element of dining. Reach out for reservations, events, or simply to say hello.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-24"
        >
          <div className="bg-white dark:bg-white/5 p-12 rounded-[3rem] shadow-xl border border-gray-100 dark:border-white/5 flex flex-col items-center text-center space-y-6 group hover:-translate-y-2 transition-all">
            <div className="bg-spice-accent/10 p-6 rounded-3xl group-hover:bg-spice-accent/20 transition-all text-spice-accent">
              <Phone size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-[0.2em] text-xs">Direct Call</h3>
              <p className="text-gray-500 text-sm italic">For urgent bookings</p>
            </div>
            <a href="tel:+15551234567" className="text-2xl font-black text-gray-900 dark:text-white hover:text-spice-accent transition-colors">+1 (555) 123-4567</a>
          </div>

          <div className="bg-white dark:bg-white/5 p-12 rounded-[3rem] shadow-xl border border-gray-100 dark:border-white/5 flex flex-col items-center text-center space-y-6 group hover:-translate-y-2 transition-all">
            <div className="bg-green-100 dark:bg-green-500/10 p-6 rounded-3xl group-hover:bg-green-500/20 transition-all text-green-600 dark:text-green-500">
              <MessageCircle size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-[0.2em] text-xs">WhatsApp</h3>
              <p className="text-gray-500 text-sm italic">Instant chat assistance</p>
            </div>
            <a href="https://wa.me/15551234567" className="text-2xl font-black text-green-600 dark:text-green-500 hover:opacity-80 transition-colors">Chat Now</a>
          </div>

          <div className="bg-white dark:bg-white/5 p-12 rounded-[3rem] shadow-xl border border-gray-100 dark:border-white/5 flex flex-col items-center text-center space-y-6 group hover:-translate-y-2 transition-all">
            <div className="bg-spice-accent/10 p-6 rounded-3xl group-hover:bg-spice-accent/20 transition-all text-spice-accent">
              <Mail size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-[0.2em] text-xs">Email Us</h3>
              <p className="text-gray-500 text-sm italic">General & Press</p>
            </div>
            <a href="mailto:hello@spicegarden.com" className="text-xl font-black text-gray-900 dark:text-white hover:text-spice-accent transition-colors underline decoration-spice-accent/30 underline-offset-8">hello@spicegarden.com</a>
          </div>
        </motion.div>

        {/* Map & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[3rem] overflow-hidden shadow-2xl h-[600px] border border-gray-200 dark:border-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.4221969429213!2d-73.985428!3d40.748817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a145!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1710515234567!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Spice Garden Location"
              className="grayscale-[0.5] invert-[0.1] dark:invert-0 dark:grayscale-0 transition-all hover:grayscale-0"
            ></iframe>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12 pl-0 lg:pl-12"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-spice-accent">
                 <Navigation size={24} />
                 <h4 className="text-xs font-bold uppercase tracking-[0.3em]">Our Location</h4>
              </div>
              <p className="text-4xl font-light serif text-gray-900 dark:text-white leading-tight">
                123 Culinary Boulevard,<br />
                Manhattan Midtown,<br />
                New York, NY 10001
              </p>
              <button className="text-spice-accent text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">Get Detailed Directions</button>
            </div>

            <div className="w-full h-px bg-gray-200 dark:bg-white/10"></div>

            <div className="space-y-8">
              <div className="flex items-center gap-4 text-spice-accent">
                 <Clock size={24} />
                 <h4 className="text-xs font-bold uppercase tracking-[0.3em]">Hours of Service</h4>
              </div>
              <div className="space-y-4 text-lg">
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-2">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Mon - Thu</span>
                  <span className="font-medium text-gray-900 dark:text-white">12:00 PM — 10:00 PM</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-2">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Fri - Sat</span>
                  <span className="font-medium text-gray-900 dark:text-white">12:00 PM — 11:30 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-spice-accent font-bold uppercase tracking-widest text-xs">Sunday</span>
                  <span className="font-medium text-gray-900 dark:text-white">11:00 AM — 04:00 PM</span>
                </div>
              </div>
            </div>

            <div className="flex gap-6 pt-4">
               <a href="#" className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-white/5 hover:bg-spice-accent hover:text-white transition-all"><Instagram size={24} /></a>
               <a href="#" className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gray-100 dark:bg-white/5 hover:bg-spice-accent hover:text-white transition-all"><Facebook size={24} /></a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
