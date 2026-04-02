const express = require('express');
const router = express.Router();
const { registerUser } = require('../controllers/user/registerController');
const { loginUser } = require('../controllers/user/loginController');
const { forgotPaaword } = require('../controllers/user/ForgotPasswordController');
const { resetPassword } = require('../controllers/user/ResetPasswordController');
const { userLogout } = require('../controllers/user/logoutController');
const { wipeUserData } = require('../controllers/user/wipeDataController');
const { changePassword } = require('../controllers/user/changePasswordController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPaaword);
router.post('/reset-password', resetPassword);
router.post('/logout', userLogout);
router.delete('/wipe-data', protect, wipeUserData);
router.put('/change-password', protect, changePassword);

module.exports = router;
