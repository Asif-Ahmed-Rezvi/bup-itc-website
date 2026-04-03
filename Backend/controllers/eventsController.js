const Event = require("../models/Event");

/* GET ALL EVENTS (Newest First) */
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });

    // ✅ RETURN CLEAN ARRAY (NO WRAPPER)
    res.json(events);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
};


/* CREATE EVENT */
exports.createEvent = async (req, res) => {
  try {
    const event = new Event(req.body);

    await event.save();

    res.status(201).json(event);

  } catch (error) {
    res.status(500).json({ message: "Failed to create event" });
  }
};