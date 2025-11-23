const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto');

const dbPath = path.join(__dirname, 'app.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to connect to SQLite database:', err.message);
  }
});

db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) {
        console.error('Failed to create users table:', err.message);
        return;
      }

      db.get('SELECT COUNT(*) AS count FROM users', (countErr, row) => {
        if (countErr) {
          console.error('Failed to read user count:', countErr.message);
          return;
        }

        if (row && row.count === 0) {
          const seedUsers = [
            { username: 'admin', password: 'password123' },
            { username: 'zon@gmail.com', password: 'zon' },
            { username: 'alice', password: 'alice123' },
            { username: 'bob', password: 'bob123' },
          ];

          seedUsers.forEach(({ username, password }) => {
            const passwordHash = crypto
              .createHash('sha256')
              .update(password)
              .digest('hex');

            db.run(
              'INSERT INTO users (username, password_hash) VALUES (?, ?)',
              [username, passwordHash],
              (insertErr) => {
                if (insertErr) {
                  console.error(`Failed to seed default user '${username}':`, insertErr.message);
                } else {
                  console.info(`Seeded default user '${username}'.`);
                }
              }
            );
          });
        }
      });
    }
  );
});

module.exports = db;
