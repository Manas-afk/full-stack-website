const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  const { title, description, date, location } = req.body;

  if (!title || !date || !location) {
    return res.status(400).json({ msg: "Title, date, and location are required" });
  }

  try {
    const event = await Event.create({
      title,
      description,
      date,
      location,
      createdBy: req.user.id,
      attendees: [],
    });

    res.json(event);
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("createdBy", "name email")
      .populate("attendees", "name email");

    res.json(events);
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};

exports.joinEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ msg: "Event not found" });
    }

    if (event.attendees.includes(req.user.id)) {
      return res.status(400).json({ msg: "User already joined this event" });
    }

    event.attendees.push(req.user.id);
    await event.save();

    res.json(event);
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ msg: "Event not found" });
    }

    if (event.createdBy.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ msg: "Unauthorized" });
    }

    await event.deleteOne();
    res.json({ msg: "Event deleted" });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};
