const express = require("express");
const { authMiddleware } = require("../middleware/auth");
const { register, login, me, logout } = require("../controllers/authController");

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.get("/me", authMiddleware, me);
authRouter.post("/logout", authMiddleware, logout);

module.exports = { authRouter };
