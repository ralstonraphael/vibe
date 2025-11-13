import sqlite3 from "sqlite3";
import { promisify } from "util";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create database connection
const db = new sqlite3.Database(path.join(__dirname, "vibe.db"));

// Promisify database methods for async/await support
db.runAsync = promisify(db.run.bind(db));
db.getAsync = promisify(db.get.bind(db));
db.allAsync = promisify(db.all.bind(db));

// Initialize database schema
async function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create users table if it doesn't exist
      db.run(
        `CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          createdAt TEXT NOT NULL
        )`,
        (err) => {
          if (err) {
            reject(err);
            return;
          }

          // Create index on email for faster lookups
          db.run(
            `CREATE INDEX IF NOT EXISTS idx_email ON users(email)`,
            (err) => {
              if (err) {
                reject(err);
                return;
              }
              console.log("Database initialized successfully");
              resolve();
            }
          );
        }
      );
    });
  });
}

// Export a promise that resolves when database is ready
export const dbReady = initializeDatabase().catch((err) => {
  console.error("Database initialization error:", err);
  throw err;
});

export default db;

