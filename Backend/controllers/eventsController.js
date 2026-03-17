const Event = require("../models/Event");
const response = require("../utils/responseHandler");

/* GET ALL EVENTS (Newest First) */
exports.getEvents = async (req, res) => {

  try {

    const events = await Event.find().sort({ date: -1 });

    response.success(res, events);

  } catch (error) {

    response.error(res, "Failed to fetch events");

  }

};


/* CREATE EVENT */
exports.createEvent = async (req, res) => {

  try {

    const event = new Event(req.body);

    await event.save();

    response.success(res, event, "Event created");

  } catch (error) {

    response.error(res, "Failed to create event");

  }

};