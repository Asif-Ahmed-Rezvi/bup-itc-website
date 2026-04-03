const mongoose = require("mongoose");

const PressSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    date: String,
    description: String,
    image: String, // ✅ IMPORTANT
    category: {
      type: String,
      default: "Announcement"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Press", PressSchema);