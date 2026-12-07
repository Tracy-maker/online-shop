const express = require("express");
const {
  login,
  logout,
  signup,
  verifyEmail,
  forgotPassword,
  resetPassword,
  checkAuth,
} = require("../controllers/userController");
const verifyToken = require("../middleware/verifyToken.js");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/verify-email", verifyEmail);
router.post("/forgot-password", forgotPassword);
router.get("/reset-password/:token", async (req, res) => {
  try {
    const user = await require("../models/userModel").findOne({ resetPasswordToken: req.params.token, resetPasswordExpiresAt: { $gt: Date.now() } });
    if (!user) return res.status(404).json({ message: "Invalid or expired reset link" });
    res.json({ email: user.email });
  } catch { res.status(500).json({ message: "Unable to validate reset link" }); }
});
router.post("/reset-password/:token", resetPassword);
router.get("/check-auth", verifyToken, checkAuth);

module.exports = router;
