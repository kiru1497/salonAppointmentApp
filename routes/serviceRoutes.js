const express = require("express");
const router = express.Router();

const serviceController = require("../controllers/serviceController");

// routes
router.get("/", serviceController.getServices);
router.post("/", serviceController.createService);
//router.post("/seed", serviceController.seedServices);

module.exports = router;
