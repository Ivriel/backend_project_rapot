// middleware/verifyToken.js
const jwt = require('jsonwebtoken');
const {isBlacklist} = require('../middleware/blacklistToken')

module.exports = function (req, res, next) {
  const authHeader = req.headers['authorization'];

  // Format yang benar: Authorization: Bearer <token>
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(400).json({ message: 'Token tidak ditemukan' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(401).json({ message: err.message });
    const blacklist =  isBlacklist(token)
    if(blacklist) {
        return res.status(401).json({ message: 'Token tidak valid' });
    }
    req.user = user; // menyimpan data user di request
    next();
});
};