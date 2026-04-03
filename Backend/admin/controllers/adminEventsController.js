const Event = require("../../models/Event");

// @desc Get all events
exports.getAllEventsAdmin = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get single event (for edit)
exports.getSingleEventAdmin = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create event (with image upload)
exports.createEventAdmin = async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

    const newEvent = new Event({
      ...req.body,
      image: imagePath
    });

    const savedEvent = await newEvent.save();

    res.status(201).json(savedEvent);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update event
exports.updateEventAdmin = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(updatedEvent);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete event
exports.deleteEventAdmin = async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);

    if (!deletedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json({ message: "Event deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};