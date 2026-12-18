const express = require('express');
const router = express.Router();
const Food = require('../models/Food');

// GET /api/foods - Fetch all food items
router.get('/', async (req, res, next) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json({ count: foods.length, data: foods });
  } catch (err) {
    next(err);
  }
});

// GET /api/foods/:id - Fetch single food item
router.get('/:id', async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ error: 'Food item not found' });
    }
    res.json({ data: food });
  } catch (err) {
    next(err);
  }
});

// POST /api/foods - Create a new food item
router.post('/', async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({ message: 'Food item created', data: food });
  } catch (err) {
    next(err);
  }
});

// PUT /api/foods/:id - Update an existing food item
router.put('/:id', async (req, res, next) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) {
      return res.status(404).json({ error: 'Food item not found' });
    }
    res.json({ message: 'Food item updated', data: food });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/foods/:id - Delete a food item
router.delete('/:id', async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ error: 'Food item not found' });
    }
    res.json({ message: 'Food item deleted', data: food });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
