//route/stockRoute.js

// routes/stockRoutes.js
// Express routes for stock CRUD operations

const express = require('express');
const router = express.Router();
const {
  createStock,
  getStocks,
  getStockById,
  updateStock,
  deleteStock
} = require('../controllers/stockController');

// RESTful CRUD routes
router.get('/', getStocks);            // GET all stocks
router.post('/', createStock);         // CREATE new stock
router.get('/:id', getStockById);      // GET stock by ID
router.put('/:id', updateStock);       // UPDATE stock by ID
router.delete('/:id', deleteStock);    // DELETE stock by ID

// Optional explicit endpoints (for testing/demo purpose)
router.post('/create', createStock);           // POST /api/stocks/create
router.get('/read', getStocks);                // GET /api/stocks/read
router.get('/get/:id', getStockById);          // GET /api/stocks/get/:id
router.put('/update/:id', updateStock);        // PUT /api/stocks/update/:id
router.delete('/delete/:id', deleteStock);     // DELETE /api/stocks/delete/:id

module.exports = router;