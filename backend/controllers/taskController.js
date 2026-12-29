const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      isActive: true,
      $or: [{ assignedTo: 'all' }, { assignedTo: req.user.id }],
    }).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (err) {
    console.error('getTasks error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, points, assignedTo } = req.body;
    if (!title || !description) {
      return res.status(400).json({ msg: 'Title and description are required' });
    }

    const task = new Task({
      title,
      description,
      points: points ? Number(points) : 10,
      assignedTo: Array.isArray(assignedTo) && assignedTo.length ? assignedTo : ['all'],
    });

    await task.save();
    return res.status(201).json(task);
  } catch (err) {
    console.error('createTask error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};
