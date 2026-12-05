const jwt = require('jsonwebtoken');
module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin' || decoded.email !== process.env.ADMIN_EMAIL) throw new Error('Forbidden');
    req.user = decoded; next();
  } catch { res.status(401).json({ success: false, message: 'Admin authorization required' }); }
};
