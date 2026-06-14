// 1. Initialize environment configurations IMMEDIATELY at line 1
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const logger = require('./middleware/logger');

// 2. Connect to MongoDB safely
connectDB();

const app = express();

// ─── Core Middleware ──────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// HTTP request logging (development only)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ─── API Routes ──────────────────────────────────────────────
app.get('/api/v1', (req, res) => {
  res.json({
    success: true,
    message: 'Inventory Management API v1',
    endpoints: {
      products: '/api/v1/products',
    },
  });
});

app.use('/api/v1/products', productRoutes);

// ─── Error Handling ──────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;