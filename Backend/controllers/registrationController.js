const Registration = require("../models/Registration");

/* =========================
   Submit Registration
========================= */
exports.submitRegistration = async (req, res) => {
  try {

    console.log("Incoming Data:", req.body);

    const {
      name,
      studentId,
      department,
      batch,
      email,
      phone,
      skills,
      motivation
    } = req.body;

    const registration = new Registration({
      name,
      studentId,
      department,
      batch,
      email,
      phone,
      skills,
      motivation
    });

    await registration.save();

    res.status(201).json({
      success: true,
      message: "Application submitted successfully"
    });

  } catch (error) {

    console.error("Registration Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }
};


/* =========================
   Get All Registrations
========================= */
exports.getRegistrations = async (req, res) => {
  try {

    const registrations = await Registration.find().sort({ createdAt: -1 });

    res.json(registrations);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }
};


/* =========================
   Update Status
========================= */
exports.updateStatus = async (req, res) => {
  try {

    const { status } = req.body;

    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(registration);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }
};


/* =========================
   ✅ NEW — Check Status
========================= */
exports.checkStatus = async (req, res) => {
  try {

    const { studentId, email } = req.query;

    if (!studentId && !email) {
      return res.status(400).json({
        message: "Provide studentId or email"
      });
    }

    const registration = await Registration.findOne({
      $or: [
        { studentId },
        { email }
      ]
    });

    if (!registration) {
      return res.status(404).json({
        message: "No application found"
      });
    }

    res.json({
      name: registration.name,
      status: registration.status
    });

  } catch (error) {

    console.error("Check Status Error:", error);

    res.status(500).json({
      message: "Server error"
    });

  }
};