const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: String, required: true },
  icon: { type: String, required: true }
});

module.exports = mongoose.model("Event", EventSchema);
