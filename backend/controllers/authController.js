const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');

function generateProfileId() {
  return 'AAR-' + crypto.randomBytes(3).toString('hex').toUpperCase();
}

function generateReferralCode(name) {
  const prefix = (name || 'USR').replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() || 'AAR';
  return prefix + crypto.randomBytes(2).toString('hex').toUpperCase();
}

function signToken(user) {
  const payload = {
    user: {
      id: user.id,
      role: user.role,
    },
  };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    mobile: user.mobile,
    city: user.city,
    college: user.college,
    collegeIdUrl: user.collegeIdUrl,
    role: user.role,
    points: user.points,
    profileId: user.profileId,
    referralCode: user.referralCode,
    delegatePassStatus: user.delegatePassStatus,
    createdAt: user.createdAt,
  };
}

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, age, mobile, city, college, referralCode } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ msg: 'User with this email already exists' });
    }

    let referredByUser = null;
    if (referralCode && referralCode.trim()) {
      referredByUser = await User.findOne({ referralCode: referralCode.trim().toUpperCase() });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      age: age ? Number(age) : undefined,
      mobile,
      city,
      college,
      profileId: generateProfileId(),
      referralCode: generateReferralCode(name),
      referredBy: referredByUser ? referredByUser._id : null,
      points: 50,
    });

    await user.save();

    if (referredByUser) {
      referredByUser.points += 25;
      await referredByUser.save();
    }

    const token = signToken(user);
    return res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error('registerUser error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ msg: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !user.password) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const token = signToken(user);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    console.error('loginUser error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    console.error('getUserProfile error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.applyForDelegatePass = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    if (user.delegatePassStatus === 'approved') {
      return res.status(400).json({ msg: 'Delegate pass already approved' });
    }
    user.delegatePassStatus = 'pending';
    await user.save();
    return res.json({ msg: 'Delegate pass application submitted', user: sanitizeUser(user) });
  } catch (err) {
    console.error('applyForDelegatePass error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const topUsers = await User.find({ role: 'user' })
      .select('name college profileId points')
      .sort({ points: -1, createdAt: 1 })
      .limit(20);
    return res.json({ leaderboard: topUsers });
  } catch (err) {
    console.error('getLeaderboard error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};
