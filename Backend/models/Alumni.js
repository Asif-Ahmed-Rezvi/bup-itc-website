const mongoose = require("mongoose");

const alumniSchema = new mongoose.Schema({
  name: String,
  position: String,
  batch: String,
  linkedin: String,
  image: String
});

module.exports = mongoose.model("Alumni", alumniSchema);