const Press = require("../../models/Press");

// GET all press
exports.getAllPressAdmin = async (req, res) => {
  try {
    const press = await Press.find().sort({ date: -1 });
    res.json(press);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single press
exports.getSinglePressAdmin = async (req, res) => {
  try {
    const press = await Press.findById(req.params.id);
    res.json(press);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE press (with image)
exports.createPressAdmin = async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

    const newPress = new Press({
      title: req.body.title,
      date: req.body.date,
      description: req.body.description,
      category: req.body.category,
      image: imagePath
    });

    const saved = await newPress.save();

    res.status(201).json({
      message: "Press created",
      press: saved
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE press
exports.updatePressAdmin = async (req, res) => {
  try {
    let updateData = { ...req.body };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Press.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({
      message: "Press updated",
      press: updated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE press
exports.deletePressAdmin = async (req, res) => {
  try {
    await Press.findByIdAndDelete(req.params.id);
    res.json({ message: "Press deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};