const db = require('../db');
const { hashPassword } = require('../logic/authLogic');

function findUserByUsername(username) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(row);
    });
  });
}

async function verifyCredentials(username, password) {
  const user = await findUserByUsername(username);
  if (!user) {
    return null;
  }

  const hashedPassword = hashPassword(password);
  if (hashedPassword !== user.password_hash) {
    return null;
  }

  return user;
}

module.exports = {
  findUserByUsername,
  verifyCredentials,
};
