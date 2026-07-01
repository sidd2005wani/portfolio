const express = require("express");
const rateLimit = require("express-rate-limit");
const Contact = require("../models/Contact");

const router = express.Router();

// Throttle the public POST so the form can't be spammed
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: { success: false, message: "Too many messages sent. Please try again later." },
});

/**
 * PUBLIC  GET /api/contact
 * Returns static contact / social info shown on the site footer + contact section.
 * This does NOT expose any submitted messages — that list is admin-only (see adminRoutes.js).
 */
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: {
      email: "Siddheshwani236@gmail.com",
      phone: "9302134949",
      github: "https://github.com/sidd2005wani",
      linkedin: "https://www.linkedin.com/in/siddhesh-wani-a471b8293",
      leetcode: "https://leetcode.com/siddeshwani/",
    },
  });
});

/**
 * PUBLIC  POST /api/contact
 * Anyone visiting the portfolio can submit a message through the contact form.
 */
router.post("/", contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, email and message are required." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address." });
    }

    const contact = await Contact.create({ name, email, subject, message });

    res.status(201).json({
      success: true,
      message: "Thanks for reaching out! I'll get back to you soon.",
      data: { id: contact._id },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
});

module.exports = router;
