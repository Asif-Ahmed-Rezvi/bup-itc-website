const Executive = require("../../models/Executive");

// GET all
exports.getAllExecutivesAdmin = async (req, res) => {
  try {
    const data = await Executive.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET one
exports.getSingleExecutiveAdmin = async (req, res) => {
  try {
    const data = await Executive.findById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
exports.createExecutiveAdmin = async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

    const exec = new Executive({
      name: req.body.name,
      position: req.body.position,
      department: req.body.department,
      linkedin: req.body.linkedin,
      image: imagePath
    });

    const saved = await exec.save();

    res.status(201).json({ message: "Created", data: saved });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateExecutiveAdmin = async (req, res) => {
  try {
    let updateData = { ...req.body };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Executive.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ message: "Updated", data: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteExecutiveAdmin = async (req, res) => {
  try {
    await Executive.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};