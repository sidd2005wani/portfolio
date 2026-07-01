const express = require("express");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many login attempts. Try again later." },
});

/**
 * PUBLIC  POST /api/auth/login
 * The only "public" door into the private side of the API. Exchanges the
 * admin email/password (set in .env) for a short-lived JWT used to call
 * the protected /api/admin/* routes.
 */
router.post("/login", loginLimiter, (req, res) => {
  const { email, password } = req.body;

  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  const token = jwt.sign({ role: "admin", email }, process.env.JWT_SECRET, {
    expiresIn: "12h",
  });

  res.json({ success: true, token });
});

module.exports = router;
