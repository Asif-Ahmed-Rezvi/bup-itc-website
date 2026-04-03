const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: String,
  time: String,
  location: String,
  image: String,
  tags: [String],
  attendees: String
}, { timestamps: true });

module.exports = mongoose.model("Event", EventSchema);