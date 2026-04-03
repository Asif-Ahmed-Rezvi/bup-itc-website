const mongoose = require("mongoose");

const ExecutiveSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    position: String,
    department: String,
    image: String,
    linkedin: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Executive", ExecutiveSchema);