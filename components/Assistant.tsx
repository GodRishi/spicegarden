
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, X } from 'lucide-react';
import { getAIRecommendation } from '../services/geminiService';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    const result = await getAIRecommendation(query);
    setResponse(result);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Action Button - Adjusted bottom position for mobile bar */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 md:bottom-8 right-6 bg-spice-accent text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 flex items-center space-x-2 ring-4 ring-white/10 dark:ring-black/10"
        >
          <Sparkles className="h-6 w-6" />
          <span className="font-black text-xs hidden sm:inline uppercase tracking-widest">Taste Guide</span>
        </button>
      )}

      {/* Assistant Modal - Fullscreen on small mobile, fixed width on desktop */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-8 sm:right-6 sm:w-[400px] sm:max-h-[600px] bg-white dark:bg-spice-dark sm:rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.3)] z-[60] flex flex-col border border-gray-100 dark:border-white/5 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="bg-spice-dark text-white p-5 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Sparkles className="text-spice-accent h-5 w-5 animate-pulse" />
              <h3 className="font-bold serif text-xl">Spice Garden AI</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-spice-accent transition-colors p-1">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {response ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                <div className="bg-spice-light dark:bg-white/5 p-4 rounded-2xl italic text-gray-700 dark:text-gray-300 text-sm border border-gray-100 dark:border-white/5">
                  "{query}"
                </div>
                <div className="bg-spice-accent/5 dark:bg-spice-accent/10 p-5 rounded-2xl text-gray-800 dark:text-gray-200 leading-relaxed text-sm whitespace-pre-wrap border border-spice-accent/10">
                  {response}
                </div>
                <button
                  onClick={() => { setResponse(null); setQuery(''); }}
                  className="text-spice-accent text-xs font-black uppercase tracking-widest hover:underline flex items-center"
                >
                  <Sparkles size={14} className="mr-2" /> Ask another question
                </button>
              </div>
            ) : (
              <div className="text-center py-10 space-y-6">
                <div className="w-16 h-16 bg-spice-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Sparkles size={32} className="text-spice-accent" />
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-light leading-relaxed">
                  I'm your digital culinary guide. Tell me what flavors you enjoy, and I'll hand-pick the perfect dishes for you.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Something mild', 'Signature feast', 'Vegetarian', 'Very spicy!'].map(tag => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-white/5 hover:bg-spice-accent hover:text-white text-gray-600 dark:text-gray-300 py-2 px-4 rounded-full transition-all border border-transparent hover:border-spice-accent"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {!response && (
            <form onSubmit={handleSubmit} className="p-5 border-t border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-spice-darker">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="E.g., 'What's a good mild vegetarian starter?'"
                  className="w-full pl-4 pr-14 py-4 rounded-2xl bg-white dark:bg-spice-dark border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-spice-accent outline-none text-sm text-gray-900 dark:text-white shadow-inner"
                  disabled={loading}
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 p-2.5 bg-spice-accent text-white rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-50 shadow-lg"
                  disabled={loading || !query.trim()}
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
};

export default Assistant;
