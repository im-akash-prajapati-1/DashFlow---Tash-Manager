const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const { body, validationResult } = require('express-validator');

// Create task
router.post('/', auth, body('title').isLength({ min: 1 }), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const task = new Task({ ...req.body, user: req.user._id });
    await task.save();
    res.json(task);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Read tasks with search & filter
router.get('/', auth, async (req, res) => {
  try {
    const { q, status, priority } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { description: new RegExp(q, 'i') }];
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Not found' });
    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
