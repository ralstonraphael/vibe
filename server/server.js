import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { body, validationResult } from "express-validator";
import db, { dbReady } from "./database.js";

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Password validation rules
const passwordRules = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true,
};

// Helper function to validate password
function validatePassword(password) {
  const errors = [];

  if (password.length < passwordRules.minLength) {
    errors.push(
      `Password must be at least ${passwordRules.minLength} characters long`
    );
  }

  if (passwordRules.requireUppercase && !/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }

  if (passwordRules.requireLowercase && !/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }

  if (passwordRules.requireNumber && !/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number");
  }

  if (
    passwordRules.requireSpecialChar &&
    !/[!@#$%^&*(),.?":{}|<>]/.test(password)
  ) {
    errors.push("Password must contain at least one special character");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// Registration endpoint
app.post(
  "/api/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array().map((e) => e.msg),
        });
      }

      const { name, email, password } = req.body;

      const normalizedEmail = email.toLowerCase().trim();

      // Check if user already exists
      const existingUser = await db.getAsync(
        "SELECT id FROM users WHERE email = ?",
        [normalizedEmail]
      );
      if (existingUser) {
        return res.status(400).json({
          success: false,
          errors: ["User with this email already exists"],
        });
      }

      // Validate password
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        return res.status(400).json({
          success: false,
          errors: passwordValidation.errors,
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user in database
      const createdAt = new Date().toISOString();
      const result = await db.runAsync(
        "INSERT INTO users (name, email, password, createdAt) VALUES (?, ?, ?, ?)",
        [name.trim(), normalizedEmail, hashedPassword, createdAt]
      );

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: {
          id: result.lastID,
          name: name.trim(),
          email: normalizedEmail,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
      // Handle unique constraint violation
      if (
        error.code === "SQLITE_CONSTRAINT" ||
        error.message?.includes("UNIQUE")
      ) {
        return res.status(400).json({
          success: false,
          errors: ["User with this email already exists"],
        });
      }
      res.status(500).json({
        success: false,
        errors: ["Internal server error"],
      });
    }
  }
);

// Login endpoint
app.post(
  "/api/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array().map((e) => e.msg),
        });
      }

      const { email, password } = req.body;

      const normalizedEmail = email.toLowerCase();

      // Find user in database
      const user = await db.getAsync("SELECT * FROM users WHERE email = ?", [
        normalizedEmail,
      ]);
      if (!user) {
        return res.status(401).json({
          success: false,
          errors: ["Invalid email or password"],
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          errors: ["Invalid email or password"],
        });
      }

      res.json({
        success: true,
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        errors: ["Internal server error"],
      });
    }
  }
);

// Get password requirements (for frontend validation)
app.get("/api/password-requirements", (req, res) => {
  res.json({
    minLength: passwordRules.minLength,
    requireUppercase: passwordRules.requireUppercase,
    requireLowercase: passwordRules.requireLowercase,
    requireNumber: passwordRules.requireNumber,
    requireSpecialChar: passwordRules.requireSpecialChar,
  });
});

// Get all users (for demo purposes - remove passwords)
app.get("/api/users", async (req, res) => {
  try {
    const allUsers = await db.allAsync(
      "SELECT id, name, email, createdAt FROM users"
    );

    res.json({
      success: true,
      count: allUsers.length,
      users: allUsers,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      errors: ["Internal server error"],
    });
  }
});

// Start server after database is initialized
dbReady
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
