import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, Loader2, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckoutModal } from './CheckoutModal';

export const CartPage: React.FC = () => {
  const { cart, loading, removeItem, updateQuantity } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleQuantityChange = async (id: string, currentQuantity: number, change: number) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      await updateQuantity(id, newQuantity);
    }
  };

  if (loading && !cart) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-black flex justify-center items-center pt-20"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="w-16 h-16 text-white" />
        </motion.div>
      </motion.div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-black flex items-center justify-center pt-20"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-md mx-4"
        >
          <motion.div
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-16"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <ShoppingBag className="w-24 h-24 text-white/30 mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-bold text-white mb-3">Your cart is empty</h2>
            <p className="text-white/60 text-lg mb-8">
              Start adding some amazing products to your cart!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors inline-flex items-center space-x-2"
            >
              <Package className="w-5 h-5" />
              <span>Browse Products</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-black pt-24 pb-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-3 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Shopping Cart
            </h1>
            <p className="text-white/60 text-lg">
              {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {cart.items.map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50, height: 0 }}
                    transition={{ 
                      duration: 0.3,
                      delay: index * 0.05,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    layout
                    className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all group"
                  >
                    <div className="flex items-center space-x-6">
                      {/* Product Image */}
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="relative w-24 h-24 rounded-xl overflow-hidden bg-white/5 flex-shrink-0"
                      >
                        <img
                          src={item.productId.image}
                          alt={item.productId.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-white mb-1 truncate">
                          {item.productId.name}
                        </h3>
                        <p className="text-white/60 text-sm">
                          ${item.productId.price.toFixed(2)} each
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3 bg-white/5 rounded-full p-1">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(item._id, item.quantity, -1)}
                          disabled={loading}
                          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
                        >
                          <Minus className="w-4 h-4 text-white" />
                        </motion.button>
                        <span className="text-lg font-bold text-white w-8 text-center">
                          {item.quantity}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleQuantityChange(item._id, item.quantity, 1)}
                          disabled={loading}
                          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </motion.button>
                      </div>

                      {/* Total Price */}
                      <div className="text-right hidden sm:block">
                        <p className="text-2xl font-bold text-white">
                          ${(item.productId.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Delete Button */}
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeItem(item._id)}
                        disabled={loading}
                        className="p-3 text-red-400 hover:bg-red-500/10 rounded-full transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </motion.button>
                    </div>

                    {/* Mobile Total */}
                    <div className="sm:hidden mt-4 pt-4 border-t border-white/10 text-right">
                      <p className="text-xl font-bold text-white">
                        ${(item.productId.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-white/70">
                    <span>Subtotal</span>
                    <span className="font-semibold">${cart.total}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Shipping</span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="font-semibold text-green-400"
                    >
                      Free
                    </motion.span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Tax</span>
                    <span className="font-semibold">Calculated at checkout</span>
                  </div>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="border-t border-white/20 pt-4 flex justify-between text-2xl font-bold text-white"
                  >
                    <span>Total</span>
                    <motion.span
                      key={cart.total}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="text-white"
                    >
                      ${cart.total}
                    </motion.span>
                  </motion.div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-white text-black py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-colors shadow-2xl"
                >
                  Proceed to Checkout
                </motion.button>

                {/* Trust Badges */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 pt-6 border-t border-white/10 space-y-3"
                >
                  <div className="flex items-center space-x-3 text-white/60 text-sm">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <span>Free shipping on all orders</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/60 text-sm">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <span>Secure checkout guaranteed</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/60 text-sm">
                    <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                    <span>30-day money-back guarantee</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <CheckoutModal
            total={cart.total}
            onClose={() => setShowCheckout(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};
