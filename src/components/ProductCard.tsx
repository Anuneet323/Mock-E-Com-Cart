import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../services/api';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  loading: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, loading }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300"
    >
      {/* Gradient Overlay on Hover */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10"
      />

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-white/5">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-sm font-medium border border-white/10"
        >
          ${product.price.toFixed(2)}
        </motion.div>

        {/* Quick Add Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(product._id)}
            disabled={loading}
            className="bg-white text-black px-6 py-3 rounded-full font-semibold flex items-center space-x-2 shadow-2xl hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5" />
            <span>Quick Add</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Title & Description */}
        <div className="space-y-2">
          <motion.h3
            className="text-xl font-bold text-white line-clamp-1 group-hover:text-white/90 transition-colors"
          >
            {product.name}
          </motion.h3>
          <p className="text-sm text-white/60 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col"
          >
            <span className="text-xs text-white/50 font-medium">Price</span>
            <span className="text-3xl font-bold text-white">
              ${product.price.toFixed(2)}
            </span>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(product._id)}
            disabled={loading}
            className="bg-white text-black px-5 py-3 rounded-full font-semibold hover:bg-white/90 transition-all flex items-center space-x-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group/btn"
          >
            <motion.div
              animate={loading ? { rotate: 360 } : { rotate: 0 }}
              transition={loading ? { duration: 1, repeat: Infinity, ease: "linear" } : {}}
            >
              <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            </motion.div>
            <span className="hidden sm:inline">Add</span>
          </motion.button>
        </div>
      </div>

      {/* Shine Effect */}
      <motion.div
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
      />
    </motion.div>
  );
};
