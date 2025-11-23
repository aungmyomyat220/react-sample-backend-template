const db = require('../db');
const { hashPassword } = require('../logic/authLogic');
const { createHttpError } = require('../utils/errors');

function getAllUsers() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM users ORDER BY id ASC', [], (err, rows) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(rows || []);
    });
  });
}

function findUserById(id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(row || null);
    });
  });
}

function createUser({ username, password }) {
  const passwordHash = hashPassword(password);

  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO users (username, password_hash) VALUES (?, ?)',
      [username, passwordHash],
      function insertCallback(err) {
        if (err) {
          if (err.code === 'SQLITE_CONSTRAINT') {
            reject(
              createHttpError({
                status: 409,
                errorCode: 'USER_ALREADY_EXISTS',
                message: 'Username already exists.',
              })
            );
            return;
          }

          reject(err);
          return;
        }

        findUserById(this.lastID)
          .then((user) => resolve(user))
          .catch((fetchErr) => reject(fetchErr));
      }
    );
  });
}

module.exports = {
  getAllUsers,
  createUser,
};
