const mongoose = require("mongoose");

const PressSchema = new mongoose.Schema({
  title: String,
  date: String,
  description: String
});

module.exports = mongoose.model("Press", PressSchema);