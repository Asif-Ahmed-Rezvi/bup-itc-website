const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  getAllPressAdmin,
  getSinglePressAdmin,
  createPressAdmin,
  updatePressAdmin,
  deletePressAdmin
} = require("../controllers/adminPressController");

// 🔥 MULTER CONFIG (same as events)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ROUTES
router.get("/", getAllPressAdmin);
router.get("/:id", getSinglePressAdmin);

router.post("/", upload.single("image"), createPressAdmin);
router.put("/:id", upload.single("image"), updatePressAdmin);

router.delete("/:id", deletePressAdmin);

module.exports = router;