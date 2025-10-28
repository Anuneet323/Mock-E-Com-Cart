import express from 'express';
import CartItem from '../models/CartItem.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    const cartItems = await CartItem.find({}).populate('productId');

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const total = cartItems.reduce((sum, item) => {
      return sum + (item.productId.price * item.quantity);
    }, 0);

    await CartItem.deleteMany({});

    const receipt = {
      name,
      email,
      total: total.toFixed(2),
      timestamp: new Date().toISOString(),
      items: cartItems.map(item => ({
        name: item.productId.name,
        quantity: item.quantity,
        price: item.productId.price,
      })),
    };

    res.json(receipt);
  } catch (error) {
    res.status(500).json({ message: 'Error processing checkout', error: error.message });
  }
});

export default router;
