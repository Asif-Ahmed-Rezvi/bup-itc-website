const mongoose = require("mongoose");

const ExecutiveSchema = new mongoose.Schema({
  name: String,
  position: String,
  image: String
});

module.exports = mongoose.model("Executive", ExecutiveSchema);