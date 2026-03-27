import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ShoppingBag, MessageSquare, Search, Menu, Zap, Globe, Shield, Cpu } from 'lucide-react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { ChatBot } from './components/ChatBot';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.1]);

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-cyan/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between border-white/5">
          <div className="flex items-center gap-8">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 bg-neon-cyan rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.5)]">
                <Zap className="w-5 h-5 text-dark-bg fill-dark-bg" />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter uppercase italic">Nexora</span>
            </motion.div>
            
            <div className="hidden md:flex items-center gap-6">
              {['Market', 'Discover', 'Labs', 'About'].map((item) => (
                <a key={item} href="#" className="text-sm font-display font-medium text-white/60 hover:text-neon-cyan transition-colors uppercase tracking-widest">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-white/60 hover:text-neon-cyan transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white/60 hover:text-neon-cyan transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-neon-pink text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(255,0,224,0.5)]">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-white/60 hover:text-neon-cyan transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/10 via-dark-bg to-dark-bg" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-cyan/5 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[100px]" />
          
          {/* Animated Grid Background */}
          <div className="absolute inset-0 opacity-20" 
            style={{ 
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} 
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-bold uppercase tracking-[0.3em] mb-6">
              The Future of Commerce
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter uppercase mb-8 leading-none">
              Next Gen <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple animate-gradient">
                Technology
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-white/60 mb-12 font-light tracking-wide">
              Experience the pinnacle of innovation. Curated high-tech gadgets designed for the next era of human evolution.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-dark-bg font-display font-bold rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all uppercase tracking-widest"
              >
                Shop Collection
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 glass text-white font-display font-bold rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest"
              >
                Explore Labs
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Floating Icons */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-12 text-white/20">
          <div className="flex flex-col items-center gap-2">
            <Globe className="w-6 h-6" />
            <span className="text-[10px] uppercase tracking-widest">Global Sync</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Shield className="w-6 h-6" />
            <span className="text-[10px] uppercase tracking-widest">Quantum Sec</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Cpu className="w-6 h-6" />
            <span className="text-[10px] uppercase tracking-widest">Neural Core</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-4">
              Featured <span className="text-neon-cyan">Artifacts</span>
            </h2>
            <p className="text-white/40 max-w-md">
              Discover our latest breakthroughs in wearable tech and autonomous systems.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-neon-cyan text-dark-bg shadow-[0_0_15px_rgba(0,242,255,0.4)]' 
                    : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 bg-white/2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="glass p-10 rounded-[40px] border-neon-cyan/10">
            <div className="w-14 h-14 rounded-2xl bg-neon-cyan/10 flex items-center justify-center mb-8 border border-neon-cyan/20">
              <Zap className="w-8 h-8 text-neon-cyan" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tight">Instant Delivery</h3>
            <p className="text-white/40 leading-relaxed">
              Our autonomous drone network ensures your tech arrives within 30 minutes of order confirmation.
            </p>
          </div>
          <div className="glass p-10 rounded-[40px] border-neon-purple/10">
            <div className="w-14 h-14 rounded-2xl bg-neon-purple/10 flex items-center justify-center mb-8 border border-neon-purple/20">
              <Shield className="w-8 h-8 text-neon-purple" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tight">Lifetime Warranty</h3>
            <p className="text-white/40 leading-relaxed">
              Every Nexora artifact is backed by our lifetime quantum-guarantee. We stand by our innovation.
            </p>
          </div>
          <div className="glass p-10 rounded-[40px] border-neon-pink/10">
            <div className="w-14 h-14 rounded-2xl bg-neon-pink/10 flex items-center justify-center mb-8 border border-neon-pink/20">
              <Globe className="w-8 h-8 text-neon-pink" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tight">Global Support</h3>
            <p className="text-white/40 leading-relaxed">
              Our AI support network is available 24/7 across all time zones and neural frequencies.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-cyan rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-dark-bg fill-dark-bg" />
            </div>
            <span className="text-2xl font-display font-black tracking-tighter uppercase italic">Nexora</span>
          </div>
          
          <div className="flex gap-12 text-sm text-white/40 font-display uppercase tracking-widest">
            <a href="#" className="hover:text-neon-cyan transition-colors">Privacy</a>
            <a href="#" className="hover:text-neon-cyan transition-colors">Terms</a>
            <a href="#" className="hover:text-neon-cyan transition-colors">Contact</a>
          </div>
          
          <div className="text-xs text-white/20 tracking-widest uppercase">
            © 2026 Nexora Systems. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating Chat Trigger */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-neon-cyan text-dark-bg rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.5)] z-40"
      >
        <MessageSquare className="w-8 h-8" />
      </motion.button>

      {/* Components */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      <ChatBot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
}
