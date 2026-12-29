const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/authMiddleware');
const { getEvents, createEvent, deleteEvent } = require('../controllers/eventController');

router.get('/', getEvents);
router.post('/', auth, adminOnly, createEvent);
router.delete('/:id', auth, adminOnly, deleteEvent);

module.exports = router;
