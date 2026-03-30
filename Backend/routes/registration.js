const express = require("express");
const router = express.Router();

const registrationController = require("../controllers/registrationController");

/* Submit form */
router.post("/", registrationController.submitRegistration);

/* Get all registrations (admin use) */
router.get("/", registrationController.getRegistrations);

/* Update status */
router.patch("/:id", registrationController.updateStatus);

/* ✅ NEW — Check status */
router.get("/status", registrationController.checkStatus);

module.exports = router;