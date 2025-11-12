// controllers/stockController.js
// Full CRUD controller for Stock items

const Stock = require('../models/stock');

// Create (POST)
const createStock = async (req, res) => {
  try {
    const { name, sku, quantity, price } = req.body;

    if (!name || !sku || quantity == null || price == null) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await Stock.findOne({ $or: [{ name }, { sku }] });
    if (existing) {
      return res.status(409).json({ message: 'Stock with same name or SKU already exists' });
    }

    const newStock = new Stock({ name, sku, quantity, price });
    await newStock.save();
    res.status(201).json(newStock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read All (GET)
const getStocks = async (req, res) => {
  try {
    const stocks = await Stock.find().sort({ name: 1 });
    res.status(200).json(stocks);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving stocks' });
  }
};

// Read by ID (GET /:id)
const getStockById = async (req, res) => {
  try {
    const stock = await Stock.findById(req.params.id);
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }
    res.status(200).json(stock);
  } catch (error) {
    res.status(400).json({ message: 'Invalid stock ID format' });
  }
};

// Update (PUT)
const updateStock = async (req, res) => {
  try {
    const updates = req.body;
    updates.lastUpdated = Date.now();

    const updatedStock = await Stock.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedStock) {
      return res.status(404).json({ message: 'Stock not found' });
    }

    res.status(200).json(updatedStock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete (DELETE)
const deleteStock = async (req, res) => {
  try {
    const deleted = await Stock.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Stock not found' });
    }

    res.status(200).json({ message: 'Stock deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Export all controller functions
module.exports = {
  createStock,   // POST /api/stocks
  getStocks,     // GET /api/stocks
  getStockById,  // GET /api/stocks/:id
  updateStock,   // PUT /api/stocks/:id
  deleteStock    // DELETE /api/stocks/:id
};