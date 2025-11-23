const crypto = require('crypto');

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function isPasswordValid(password, passwordHash) {
  if (!password || !passwordHash) {
    return false;
  }

  return hashPassword(password) === passwordHash;
}

function sanitizeUser(user) {
  if (!user) {
    return null;
  }

  const { password_hash: _passwordHash, ...rest } = user;
  return rest;
}

function sanitizeUsers(users = []) {
  return users.map((user) => sanitizeUser(user)).filter(Boolean);
}

module.exports = {
  hashPassword,
  isPasswordValid,
  sanitizeUser,
  sanitizeUsers,
};
