const express = require("express");
const { authMiddleware } = require("../middleware/auth");
const { getDashboard } = require("../controllers/dashboardController");

const dashboardRouter = express.Router();

dashboardRouter.use(authMiddleware);
dashboardRouter.get("/", getDashboard);

module.exports = { dashboardRouter };
