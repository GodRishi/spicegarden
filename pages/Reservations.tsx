import React, { useState } from 'react';
import { Calendar, Users, Clock, MessageSquare, CheckCircle2, MapPin, Phone, Info, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation } from '../types';

const ReservationPage: React.FC = () => {
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-32 min-h-screen bg-spice-light dark:bg-spice-darker transition-colors duration-500 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-xl mx-auto text-center space-y-8 pt-20"
            >
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-5xl font-black serif text-gray-900 dark:text-white">Confirmed!</h2>
              <p className="text-xl text-gray-500 font-light leading-relaxed">
                We look forward to hosting you, <span className="text-spice-accent font-bold">{formData.name}</span>.
              </p>
              <div className="bg-white dark:bg-white/5 p-8 rounded-3xl text-left space-y-4 shadow-xl">
                <div className="flex justify-between border-b border-gray-100 dark:border-white/10 pb-4">
                  <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Date</span>
                  <span className="text-gray-900 dark:text-white font-bold">{formData.date}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 dark:border-white/10 pb-4">
                  <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Time</span>
                  <span className="text-gray-900 dark:text-white font-bold">{formData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Guests</span>
                  <span className="text-gray-900 dark:text-white font-bold">{formData.guests} People</span>
                </div>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="text-spice-accent font-bold uppercase tracking-widest text-xs hover:underline underline-offset-4"
              >
                Make Another Reservation
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              {/* Info Side */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-12 lg:sticky lg:top-32"
              >
                <div className="space-y-6">
                  <span className="text-spice-accent font-bold uppercase tracking-[0.3em] text-xs">Reservations</span>
                  <h1 className="text-6xl md:text-7xl font-black serif text-gray-900 dark:text-white leading-tight">
                    Secure Your <br /><span className="text-spice-accent">Experience</span>
                  </h1>
                  <p className="text-xl text-gray-500 font-light leading-loose max-w-md">
                    We recommend booking at least 24 hours in advance for weekend dining.
                  </p>
                </div>

                <div className="space-y-8 border-t border-gray-200 dark:border-white/10 pt-12">
                  <div className="flex gap-6">
                    <div className="p-4 bg-spice-accent/10 rounded-2xl text-spice-accent h-fit">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-widest text-xs mb-2">Dining Hours</h4>
                      <p className="text-gray-500 leading-relaxed text-sm">
                        Lunch: 12:00 PM — 3:00 PM<br />
                        Dinner: 6:00 PM — 11:00 PM
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="p-4 bg-spice-accent/10 rounded-2xl text-spice-accent h-fit">
                      <Users size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-widest text-xs mb-2">Large Parties</h4>
                      <p className="text-gray-500 leading-relaxed text-sm">
                        For groups larger than 8, please contact us directly at <a href="tel:+15551234567" className="text-spice-accent hover:underline">+1 (555) 123-4567</a>.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Form Side */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white dark:bg-white/5 p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-white/5"
              >
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-8 py-5 rounded-2xl bg-gray-50 dark:bg-black/20 border-none focus:ring-2 focus:ring-spice-accent/50 outline-none transition-all text-lg font-medium text-gray-900 dark:text-white placeholder-gray-400"
                        placeholder="e.g. Jane Doe"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Date</label>
                        <input
                          required
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          className="w-full px-8 py-5 rounded-2xl bg-gray-50 dark:bg-black/20 border-none focus:ring-2 focus:ring-spice-accent/50 outline-none transition-all text-lg font-medium text-gray-900 dark:text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Time</label>
                        <select
                          required
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          className="w-full px-8 py-5 rounded-2xl bg-gray-50 dark:bg-black/20 border-none focus:ring-2 focus:ring-spice-accent/50 outline-none transition-all text-lg font-medium text-gray-900 dark:text-white appearance-none"
                        >
                          <option value="">Select Time</option>
                          <optgroup label="Lunch">
                            <option value="12:00">12:00 PM</option>
                            <option value="12:30">12:30 PM</option>
                            <option value="13:00">01:00 PM</option>
                          </optgroup>
                          <optgroup label="Dinner">
                            <option value="18:00">06:00 PM</option>
                            <option value="18:30">06:30 PM</option>
                            <option value="19:00">07:00 PM</option>
                            <option value="19:30">07:30 PM</option>
                            <option value="20:00">08:00 PM</option>
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Guests</label>
                      <div className="flex flex-wrap gap-3">
                        {[2, 3, 4, 5, 6, 8].map(n => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setFormData({...formData, guests: n})}
                            className={`w-14 h-14 rounded-2xl font-bold text-lg transition-all ${
                              formData.guests === n 
                                ? 'bg-spice-accent text-white shadow-lg scale-110' 
                                : 'bg-gray-50 dark:bg-black/20 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Contact Phone</label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-8 py-5 rounded-2xl bg-gray-50 dark:bg-black/20 border-none focus:ring-2 focus:ring-spice-accent/50 outline-none transition-all text-lg font-medium text-gray-900 dark:text-white placeholder-gray-400"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-spice-accent hover:bg-amber-600 text-white py-6 rounded-2xl font-bold uppercase tracking-[0.2em] transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="animate-pulse">Confirming...</span>
                    ) : (
                      <>
                        <span>Confirm Booking</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ReservationPage;
