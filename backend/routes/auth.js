const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  registerUser,
  loginUser,
  getUserProfile,
  applyForDelegatePass,
  getLeaderboard,
} = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', auth, getUserProfile);
router.post('/delegate-pass/apply', auth, applyForDelegatePass);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
