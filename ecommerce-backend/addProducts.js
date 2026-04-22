const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const newProducts = [
  // Tech & Gadgets
  {
    name: '4K Ultra HD Monitor — 27 inch',
    description: 'Stunning 4K IPS display with 99% sRGB color accuracy, USB-C connectivity, and adjustable stand. Perfect for creators and developers.',
    price: 449.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    countInStock: 10,
    rating: 4.7,
  },
  {
    name: 'Wireless Ergonomic Mouse',
    description: 'Vertical ergonomic design reduces wrist strain. 4000 DPI sensor with silent clicks and Bluetooth multi-device support.',
    price: 59.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    countInStock: 42,
    rating: 4.4,
  },
  {
    name: 'USB-C Hub — 7-in-1',
    description: 'Compact hub with HDMI 4K, 3 USB 3.0 ports, SD card reader, and 100W power delivery. Essential for modern laptops.',
    price: 39.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500',
    countInStock: 55,
    rating: 4.3,
  },
  {
    name: 'Noise-Cancelling Earbuds Pro',
    description: 'True wireless earbuds with adaptive ANC, transparency mode, and 8-hour battery. IPX5 water-resistant for workouts.',
    price: 179.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=500',
    countInStock: 28,
    rating: 4.6,
  },
  // Fashion
  {
    name: 'Classic Denim Jacket',
    description: 'Vintage-wash denim jacket with brass buttons and chest pockets. A wardrobe essential for layering in any season.',
    price: 89.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    countInStock: 22,
    rating: 4.5,
  },
  {
    name: 'Canvas Backpack — Explorer',
    description: 'Durable waxed canvas backpack with leather trim. Fits 15" laptop, water-resistant coating, and padded straps.',
    price: 79.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    countInStock: 16,
    rating: 4.7,
  },
  {
    name: 'Minimalist Analog Watch',
    description: 'Japanese quartz movement with sapphire crystal glass. Genuine leather strap in midnight black. 40mm case.',
    price: 159.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500',
    countInStock: 14,
    rating: 4.8,
  },
  // Home & Kitchen
  {
    name: 'French Press Coffee Maker',
    description: 'Double-wall stainless steel French press. Keeps coffee hot for hours. 34oz capacity with fine mesh filter.',
    price: 44.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
    countInStock: 38,
    rating: 4.6,
  },
  {
    name: 'Bamboo Desk Organizer',
    description: 'Natural bamboo desktop organizer with compartments for pens, phone, and accessories. Eco-friendly and elegant.',
    price: 27.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500',
    countInStock: 48,
    rating: 4.2,
  },
  {
    name: 'Aromatherapy Essential Oil Diffuser',
    description: 'Ultrasonic mist diffuser with LED mood lighting and auto shut-off. 300ml capacity covers up to 300 sq ft.',
    price: 36.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500',
    countInStock: 32,
    rating: 4.5,
  },
  // Sports & Outdoors (new category)
  {
    name: 'Yoga Mat — Premium Non-Slip',
    description: 'Extra thick 6mm eco-friendly TPE yoga mat with alignment lines. Non-slip surface and carrying strap included.',
    price: 49.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    countInStock: 30,
    rating: 4.7,
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Triple-insulated 32oz bottle keeps drinks cold 24hrs or hot 12hrs. BPA-free with leak-proof lid.',
    price: 34.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    countInStock: 65,
    rating: 4.6,
  },
  {
    name: 'Resistance Bands Set',
    description: 'Set of 5 fabric resistance bands with varying levels. Perfect for home workouts, physical therapy, and stretching.',
    price: 24.99,
    category: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500',
    countInStock: 70,
    rating: 4.4,
  },
  // Books & Stationery (new category)
  {
    name: 'Leather-Bound Journal',
    description: 'Handmade genuine leather journal with 240 pages of acid-free paper. Perfect for writing, sketching, or journaling.',
    price: 29.99,
    category: 'Books & Stationery',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
    countInStock: 40,
    rating: 4.8,
  },
  {
    name: 'Fountain Pen — Executive Series',
    description: 'Elegant brass fountain pen with medium nib. Smooth ink flow and beautiful weight balance. Comes in gift box.',
    price: 69.99,
    category: 'Books & Stationery',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=500',
    countInStock: 20,
    rating: 4.6,
  },
];

const addProducts = async () => {
  try {
    await Product.insertMany(newProducts);
    console.log(`${newProducts.length} new products added successfully!`);
    console.log('Total products now:', await Product.countDocuments());
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

addProducts();
