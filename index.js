const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const stockRoutes = require('./route/stockRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.send('Stock Management API is running');
});

// Stock API routes
app.use('/api/stocks', stockRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});