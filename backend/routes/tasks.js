const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/authMiddleware');
const { getTasks, createTask } = require('../controllers/taskController');

router.get('/', auth, getTasks);
router.post('/', auth, adminOnly, createTask);

module.exports = router;
