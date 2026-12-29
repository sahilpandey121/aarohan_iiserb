const Event = require('../models/Event');

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    return res.json(events);
  } catch (err) {
    console.error('getEvents error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { name, description, date, venue, category, points, registrationOpen } = req.body;
    if (!name || !description || !date || !venue) {
      return res.status(400).json({ msg: 'Name, description, date, and venue are required' });
    }

    const event = new Event({
      name,
      description,
      date,
      venue,
      category: category || 'Technical',
      points: points ? Number(points) : 0,
      registrationOpen: registrationOpen !== undefined ? Boolean(registrationOpen) : true,
    });

    await event.save();
    return res.status(201).json(event);
  } catch (err) {
    console.error('createEvent error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }
    return res.json({ msg: 'Event deleted' });
  } catch (err) {
    console.error('deleteEvent error:', err);
    return res.status(500).json({ msg: 'Server error' });
  }
};
