const express = require("express");
const router = express.Router();

const registrationController = require("../controllers/registrationController");
const adminAuth = require("../admin/middleware/adminAuth");

/* Submit form */
router.post("/", registrationController.submitRegistration);

/* Get all registrations (admin use) */
router.get("/", adminAuth, registrationController.getRegistrations);

/* Update status */
router.patch("/:id", adminAuth, registrationController.updateStatus);

/* ✅ NEW — Check status */
router.get("/status", registrationController.checkStatus);

module.exports = router;
