const Registration = require("../models/Registration");

// Register
exports.registerForEvent = async (req, res) => {
  try {
    const registration = new Registration(req.body);
    await registration.save();
    res.status(201).json(registration);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// View registrations
exports.getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate("eventId");
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Cancel registration
exports.deleteRegistration = async (req, res) => {
  try {
    await Registration.findByIdAndDelete(req.params.id);
    res.json({ message: "Registration cancelled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
