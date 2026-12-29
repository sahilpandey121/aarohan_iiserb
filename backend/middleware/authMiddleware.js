const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const header = req.header('Authorization') || req.header('x-auth-token');
  if (!header) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : header.trim();
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    return res.status(401).json({ msg: 'Token is not valid' });
  }
}

function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ msg: 'Admin access required' });
  }
  next();
}

module.exports = auth;
module.exports.adminOnly = adminOnly;
