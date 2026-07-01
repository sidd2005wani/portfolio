const express = require("express");
const Contact = require("../models/Contact");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// Everything below this line requires a valid admin JWT
router.use(requireAuth);

// PRIVATE  GET /api/admin/messages — list every contact submission
router.get("/messages", async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });
  res.json({ success: true, count: messages.length, data: messages });
});

// PRIVATE  PATCH /api/admin/messages/:id/read — mark a message as read
router.patch("/messages/:id/read", async (req, res) => {
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  if (!updated) return res.status(404).json({ success: false, message: "Message not found" });
  res.json({ success: true, data: updated });
});

// PRIVATE  DELETE /api/admin/messages/:id
router.delete("/messages/:id", async (req, res) => {
  const deleted = await Contact.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: "Message not found" });
  res.json({ success: true, message: "Message deleted" });
});

module.exports = router;
