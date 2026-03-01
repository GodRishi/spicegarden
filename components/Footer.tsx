import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, UtensilsCrossed } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-spice-darker text-gray-400 pt-32 pb-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          {/* Brand Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-white">
              <UtensilsCrossed className="h-8 w-8 text-spice-accent" />
              <span className="text-2xl font-black tracking-widest serif">SPICE GARDEN</span>
            </div>
            <p className="text-sm leading-loose font-light max-w-xs">
              Experience the symphony of traditional spices and modern culinary art. Authentic taste of the East, crafted with passion.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-spice-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-spice-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-spice-accent transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Navigation</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/menu" className="hover:text-spice-accent transition-colors block py-1">Our Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-spice-accent transition-colors block py-1">Book a Table</Link></li>
              <li><Link to="/gallery" className="hover:text-spice-accent transition-colors block py-1">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-spice-accent transition-colors block py-1">Contact Us</Link></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-8">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Hours</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Mon - Thu</span>
                <span className="text-white">12 PM - 10 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Fri - Sat</span>
                <span className="text-white">12 PM - 11:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-spice-accent">Sunday</span>
                <span className="text-white">11 AM - 10 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Contact</h4>
            <ul className="space-y-6 text-sm font-medium">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-spice-accent shrink-0 mt-1" />
                <span className="leading-relaxed">123 Culinary Boulevard,<br />Foodie District, NY 10001</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-spice-accent shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-spice-accent shrink-0" />
                <span>hello@spicegarden.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs tracking-[0.2em] uppercase text-gray-600">
          <p>&copy; {new Date().getFullYear()} Spice Garden Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
