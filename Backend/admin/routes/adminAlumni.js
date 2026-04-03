const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  getAllAlumniAdmin,
  getSingleAlumniAdmin,
  createAlumniAdmin,
  updateAlumniAdmin,
  deleteAlumniAdmin
} = require("../controllers/adminAlumniController");

/* ================= MULTER ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.get("/", getAllAlumniAdmin);
router.get("/:id", getSingleAlumniAdmin);

router.post("/", upload.single("image"), createAlumniAdmin);
router.put("/:id", upload.single("image"), updateAlumniAdmin);

router.delete("/:id", deleteAlumniAdmin);

module.exports = router;