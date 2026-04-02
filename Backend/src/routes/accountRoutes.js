const express = require('express');
const router = express.Router();
const {
    getAccounts,
    addAccount,
    updateAccountStatus,
    deleteAccount
} = require('../controllers/accountController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/accounts/:userId
router.get('/:userId', protect, getAccounts);

// @route   POST /api/accounts
router.post('/', protect, addAccount);

// @route   PATCH /api/accounts/:accountId/status
router.patch('/:accountId/status', protect, updateAccountStatus);

// @route   DELETE /api/accounts/:accountId
router.delete('/:accountId', protect, deleteAccount);

module.exports = router;
