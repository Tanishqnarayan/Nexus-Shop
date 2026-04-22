const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');
const products = require('./data/products');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    // Create admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@nexusshop.com',
      password: hashedPassword,
      isAdmin: true,
    });

    console.log('Admin user created: admin@nexusshop.com / admin123');

    // Insert products
    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully!`);

    console.log('\nDatabase seeded! You can now start the server.');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
