# API Testing Guide

## 1. Seed Sample Data
Populate MongoDB with initial menu items (`Pizza`, `Veg Burger`, `Cold Coffee`):
```bash
node src/seed.js# Commit 12: src/seed.js (Seed script with sample items)
@'
require('dotenv').config();
const mongoose = require('mongoose');
const Food = require('./models/Food');

const sampleFoods = [
  { name: 'Pizza', category: 'Fast Food', price: 299, available: true },
  { name: 'Veg Burger', category: 'Fast Food', price: 149, available: true },
  { name: 'Cold Coffee', category: 'Beverage', price: 119, available: true },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Food.deleteMany({});
    await Food.insertMany(sampleFoods);
    console.log(`[Seed] Inserted ${sampleFoods.length} sample food items.`);
    process.exit(0);
  } catch (err) {
    console.error(`[Seed] Error: ${err.message}`);
    process.exit(1);
  }
};

seedDB();
