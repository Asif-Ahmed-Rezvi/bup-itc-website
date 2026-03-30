const mongoose = require("mongoose");

const SettingsSchema = new mongoose.Schema({
  registrationOpen: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Settings", SettingsSchema);