const Alumni = require("../../models/Alumni");

/* ================= GET ALL ================= */
exports.getAllAlumniAdmin = async (req, res) => {
  try {
    const alumni = await Alumni.find().sort({ createdAt: -1 });
    res.json(alumni);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= GET SINGLE ================= */
exports.getSingleAlumniAdmin = async (req, res) => {
  try {
    const alumni = await Alumni.findById(req.params.id);
    res.json(alumni);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= CREATE ================= */
exports.createAlumniAdmin = async (req, res) => {
  try {
    console.log("BODY:", req.body); // 🔥 DEBUG
    console.log("FILE:", req.file); // 🔥 DEBUG

    const alumni = new Alumni({
      name: req.body.name || "",        // ✅ FIX
      position: req.body.position || "",
      batch: req.body.batch || "",
      linkedin: req.body.linkedin || "",
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });

    const saved = await alumni.save();
    res.json(saved);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= UPDATE ================= */
exports.updateAlumniAdmin = async (req, res) => {
  try {
    const updatedData = {
      name: req.body.name || "",
      position: req.body.position || "",
      batch: req.body.batch || "",
      linkedin: req.body.linkedin || ""
    };

    if (req.file) {
      updatedData.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Alumni.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= DELETE ================= */
exports.deleteAlumniAdmin = async (req, res) => {
  try {
    await Alumni.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};