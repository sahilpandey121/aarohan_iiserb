const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/authMiddleware');
const {
  getAllUsers,
  updateDelegatePassStatus,
  adjustUserPoints,
} = require('../controllers/adminController');

router.get('/users', auth, adminOnly, getAllUsers);
router.put('/delegate-pass/:id', auth, adminOnly, updateDelegatePassStatus);
router.put('/points/:id', auth, adminOnly, adjustUserPoints);

module.exports = router;
