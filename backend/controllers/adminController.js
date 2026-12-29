const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    return res.json(users);
  } catch (err) {
    console.error('getAllUsers error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.updateDelegatePassStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['none', 'pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ msg: 'Invalid delegate pass status' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { delegatePassStatus: status },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    return res.json(user);
  } catch (err) {
    console.error('updateDelegatePassStatus error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.adjustUserPoints = async (req, res) => {
  try {
    const { delta } = req.body;
    const change = Number(delta);
    if (!Number.isFinite(change)) {
      return res.status(400).json({ msg: 'Valid numeric delta is required' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $inc: { points: change } },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    return res.json(user);
  } catch (err) {
    console.error('adjustUserPoints error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};
