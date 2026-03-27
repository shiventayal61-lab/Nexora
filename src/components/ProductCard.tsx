import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative glass rounded-3xl overflow-hidden transition-all duration-500 hover:border-neon-cyan/50"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
      
      <div className="relative h-full flex flex-col bg-dark-bg/40">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {product.isNew && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-neon-cyan text-dark-bg text-[10px] font-bold uppercase tracking-widest rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]">
              New
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-neon-cyan font-bold">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-white/60">
              <Star className="w-3 h-3 fill-neon-cyan text-neon-cyan" />
              {product.rating}
            </div>
          </div>
          
          <h3 className="text-xl font-display font-bold mb-2 group-hover:text-neon-cyan transition-colors">
            {product.name}
          </h3>
          
          <p className="text-sm text-white/50 line-clamp-2 mb-6 flex-1">
            {product.description}
          </p>

          <div className="flex items-center justify-between mt-auto">
            <div className="flex flex-col">
              <span className="text-xs text-white/40 uppercase tracking-widest">Price</span>
              <span className="text-2xl font-display font-bold text-white">
                ${product.price}
              </span>
            </div>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => onAddToCart(product)}
              className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-neon-cyan hover:text-dark-bg transition-all duration-300 group/btn"
            >
              <Plus className="w-6 h-6 group-hover/btn:rotate-90 transition-transform duration-300" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
