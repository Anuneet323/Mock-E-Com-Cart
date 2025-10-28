import mongoose from 'mongoose';
import Product from './models/Product.js';
import CartItem from './models/CartItem.js';

// ✅ Direct connection to local MongoDB (no .env)
const MONGO_URI = 'mongodb://localhost:27017/myRandomDB';

// ✅ Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// ✅ Sample products
const products = [
  {
    name: 'Wireless Headphones',
    price: 89.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Premium wireless headphones with noise cancellation',
  },
  {
    name: 'Smart Watch',
    price: 199.99,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Fitness tracking smart watch with heart rate monitor',
  },
  {
    name: 'Laptop Backpack',
    price: 49.99,
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Durable backpack with padded laptop compartment',
  },
  {
    name: 'Portable Speaker',
    price: 59.99,
    image: 'https://images.pexels.com/photos/1279406/pexels-photo-1279406.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Waterproof Bluetooth speaker with 12-hour battery',
  },
  {
    name: 'USB-C Hub',
    price: 39.99,
    image: 'https://images.pexels.com/photos/7533347/pexels-photo-7533347.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Multi-port USB-C hub with HDMI and SD card reader',
  },
  {
    name: 'Mechanical Keyboard',
    price: 129.99,
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'RGB mechanical keyboard with customizable switches',
  },
  {
    name: 'Wireless Mouse',
    price: 34.99,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Ergonomic wireless mouse with precision tracking',
  },
  {
    name: 'Phone Stand',
    price: 19.99,
    image: 'https://images.pexels.com/photos/4195325/pexels-photo-4195325.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Adjustable aluminum phone stand for desk',
  },
  {
    name: 'Webcam HD',
    price: 79.99,
    image: 'https://images.pexels.com/photos/5081929/pexels-photo-5081929.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: '1080p webcam with built-in microphone',
  },
  {
    name: 'LED Desk Lamp',
    price: 44.99,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Adjustable LED desk lamp with USB charging port',
  },
  {
    name: 'Gaming Chair',
    price: 249.99,
    image: 'https://images.pexels.com/photos/7045559/pexels-photo-7045559.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Ergonomic gaming chair with lumbar support and RGB lights',
  },
  {
    name: '4K Monitor',
    price: 329.99,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500',
    description: 'Ultra HD 27-inch monitor with HDR display',
  },
  {
    name: 'External SSD 1TB',
    price: 119.99,
    image: 'https://images.pexels.com/photos/4496276/pexels-photo-4496276.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Portable solid-state drive with fast transfer speeds',
  },
  {
    name: 'Smart LED Bulb',
    price: 24.99,
    image: 'https://images.pexels.com/photos/132700/pexels-photo-132700.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Wi-Fi enabled smart bulb with color control',
  },
  {
    name: 'Noise Cancelling Earbuds',
    price: 149.99,
    image: 'https://images.pexels.com/photos/5077041/pexels-photo-5077041.jpeg?auto=compress&cs=tinysrgb&w=500',
    description: 'Compact wireless earbuds with active noise cancellation',
  },
];

// ✅ Seeder function
const seedDatabase = async () => {
  try {
    await connectDB();

    await CartItem.deleteMany({});
    await Product.deleteMany({});

    await Product.insertMany(products);

    console.log('✅ Database seeded successfully!');
    console.log(`${products.length} products added`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
