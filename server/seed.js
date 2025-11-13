import db, { dbReady } from "./database.js";
import bcrypt from "bcryptjs";

const sampleUsers = [
  {
    name: "John Doe",
    email: "john@example.com",
    password: "SecurePass123!",
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    password: "MyPassword456@",
  },
  {
    name: "Bob Johnson",
    email: "bob@example.com",
    password: "StrongPass789#",
  },
  {
    name: "Alice Williams",
    email: "alice@example.com",
    password: "SafePassword321$",
  },
];

async function seedDatabase() {
  try {
    // Wait for database to be ready
    await dbReady;

    console.log("Starting database seeding...");

    for (const user of sampleUsers) {
      // Check if user already exists
      const existing = await db.getAsync(
        "SELECT id FROM users WHERE email = ?",
        [user.email.toLowerCase()]
      );

      if (existing) {
        console.log(`User ${user.email} already exists, skipping...`);
        continue;
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(user.password, 10);
      const createdAt = new Date().toISOString();

      // Insert user
      await db.runAsync(
        "INSERT INTO users (name, email, password, createdAt) VALUES (?, ?, ?, ?)",
        [user.name, user.email.toLowerCase(), hashedPassword, createdAt]
      );

      console.log(`✓ Added user: ${user.name} (${user.email})`);
    }

    // Show all users
    const allUsers = await db.allAsync(
      "SELECT id, name, email, createdAt FROM users"
    );
    console.log(`\nTotal users in database: ${allUsers.length}`);
    console.log("\nUsers:");
    allUsers.forEach((user) => {
      console.log(`  - ${user.name} (${user.email})`);
    });

    console.log("\nDatabase seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();

