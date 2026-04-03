const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  getAllEventsAdmin,
  getSingleEventAdmin,
  createEventAdmin,
  updateEventAdmin,
  deleteEventAdmin
} = require("../controllers/adminEventsController");

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// routes
router.get("/", getAllEventsAdmin);
router.get("/:id", getSingleEventAdmin);

router.post("/", upload.single("image"), createEventAdmin);
router.put("/:id", upload.single("image"), updateEventAdmin);

router.delete("/:id", deleteEventAdmin);

module.exports = router;