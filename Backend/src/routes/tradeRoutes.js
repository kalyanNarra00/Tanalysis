const express = require('express');
const router = express.Router();
const { addTrade } = require('../controllers/trade/addTradeController');
const { getTrades } = require('../controllers/trade/getTradesController');
const { importTradesFromImage } = require('../controllers/trade/importTradeController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/trades
// @desc    Add a new trade
router.post('/', protect, addTrade);

// @route   GET /api/trades/:userId
// @desc    Get all trades for a user
router.get('/:userId', protect, getTrades);

// @route   POST /api/trades/import
// @desc    Import trades from an image
router.post('/import', protect, importTradesFromImage);

module.exports = router;
