const express = require("express");
const router = express.Router();

const {
  getEvents,
  getSingleEvent,
  createEvent
} = require("../controllers/eventsController");

const adminAuth = require("../admin/middleware/adminAuth");

router.get("/", getEvents);

/* GET SINGLE EVENT */
router.get("/:id", getSingleEvent);

/* CREATE EVENT */
router.post("/", adminAuth, createEvent);

module.exports = router;