import React, { useState } from 'react';
import { ShoppingCart, Package, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

interface NavbarProps {
  currentPage: 'products' | 'cart';
  onNavigate: (page: 'products' | 'cart') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { cart } = useCart();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const handleNavigate = (page: 'products' | 'cart') => {
    onNavigate(page);
    setIsDrawerOpen(false);
  };

  return (
    <>
      {/* Full Width Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 w-full"
      >
        <div className="bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-2xl px-6 py-3">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Package className="w-7 h-7 text-white" />
              </motion.div>
              <span className="text-lg font-bold text-white hidden sm:block">
                Vibe Commerce
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2 bg-white/5 rounded-full p-1">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('products')}
                className="relative px-6 py-2 rounded-full font-medium transition-colors"
              >
                {currentPage === 'products' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 ${
                  currentPage === 'products' ? 'text-black' : 'text-white/70'
                }`}>
                  Products
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('cart')}
                className="relative px-6 py-2 rounded-full font-medium transition-colors flex items-center space-x-2"
              >
                {currentPage === 'cart' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <ShoppingCart className={`w-5 h-5 relative z-10 ${
                  currentPage === 'cart' ? 'text-black' : 'text-white/70'
                }`} />
                <span className={`relative z-10 ${
                  currentPage === 'cart' ? 'text-black' : 'text-white/70'
                }`}>
                  Cart
                </span>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative z-10 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              className="md:hidden text-white relative"
            >
              <Menu className="w-6 h-6" />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-80 bg-black border-l border-white/10 z-50 md:hidden shadow-2xl"
            >
              <div className="p-6">
                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsDrawerOpen(false)}
                  className="absolute top-6 right-6 text-white/70 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>

                {/* Logo */}
                <div className="flex items-center space-x-2 mb-12">
                  <Package className="w-8 h-8 text-white" />
                  <span className="text-xl font-bold text-white">Vibe Commerce</span>
                </div>

                {/* Navigation Items */}
                <div className="space-y-4">
                  <motion.button
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigate('products')}
                    className={`w-full text-left px-6 py-4 rounded-2xl font-medium transition-all ${
                      currentPage === 'products'
                        ? 'bg-white text-black'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    Products
                  </motion.button>

                  <motion.button
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigate('cart')}
                    className={`w-full text-left px-6 py-4 rounded-2xl font-medium transition-all flex items-center justify-between ${
                      currentPage === 'cart'
                        ? 'bg-white text-black'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <ShoppingCart className="w-5 h-5" />
                      <span>Cart</span>
                    </div>
                    {itemCount > 0 && (
                      <span className="bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                        {itemCount}
                      </span>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
