const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  getAllExecutivesAdmin,
  getSingleExecutiveAdmin,
  createExecutiveAdmin,
  updateExecutiveAdmin,
  deleteExecutiveAdmin
} = require("../controllers/adminExecutivesController");

// multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.get("/", getAllExecutivesAdmin);
router.get("/:id", getSingleExecutiveAdmin);

router.post("/", upload.single("image"), createExecutiveAdmin);
router.put("/:id", upload.single("image"), updateExecutiveAdmin);

router.delete("/:id", deleteExecutiveAdmin);

module.exports = router;