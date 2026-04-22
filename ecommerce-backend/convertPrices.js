const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const newPrices = {
  'Wireless Noise-Cancelling Headphones': 2499,
  'Smart Fitness Watch Pro': 1999,
  'Ultra-Slim Laptop Stand': 699,
  'Leather Messenger Bag': 1299,
  'Mechanical Gaming Keyboard': 1499,
  'Minimalist Ceramic Mug Set': 499,
  'Running Shoes — CloudStep': 1299,
  'Portable Bluetooth Speaker': 899,
  'Scented Soy Candle Collection': 399,
  'Wireless Charging Pad': 349,
  'Premium Sunglasses — Aviator': 999,
  'Smart Home LED Bulb Pack': 599,
  '4K Ultra HD Monitor — 27 inch': 3999,
  'Wireless Ergonomic Mouse': 799,
  'USB-C Hub — 7-in-1': 549,
  'Noise-Cancelling Earbuds Pro': 1799,
  'Classic Denim Jacket': 999,
  'Canvas Backpack — Explorer': 899,
  'Minimalist Analog Watch': 1499,
  'French Press Coffee Maker': 599,
  'Bamboo Desk Organizer': 349,
  'Aromatherapy Essential Oil Diffuser': 449,
  'Yoga Mat — Premium Non-Slip': 599,
  'Stainless Steel Water Bottle': 399,
  'Resistance Bands Set': 299,
  'Leather-Bound Journal': 349,
  'Fountain Pen — Executive Series': 799,
};

const updatePrices = async () => {
  try {
    const products = await Product.find({});

    for (const product of products) {
      if (newPrices[product.name]) {
        product.price = newPrices[product.name];
        await product.save();
      }
    }

    console.log(`${products.length} product prices updated to generous INR values!`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

updatePrices();
