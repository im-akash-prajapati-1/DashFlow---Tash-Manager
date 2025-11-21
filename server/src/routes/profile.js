const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const { body, validationResult } = require('express-validator');

router.get('/', auth, async (req, res) => {
  res.json(req.user);
});

router.put('/', auth, body('name').optional().isLength({ min: 2 }), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { name } = req.body;
    if (name) req.user.name = name;
    await req.user.save();
    res.json(req.user);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
