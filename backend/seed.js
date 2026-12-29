require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('./models/Event');

const events = [
  {
    name: 'Aarohan Hackathon',
    description: '24-hour coding sprint solving real-world campus and society challenges.',
    date: 'Day 1 - 10:00 AM',
    venue: 'LHC Auditorium',
    category: 'Technical',
    points: 150,
    registrationOpen: true,
  },
  {
    name: 'RoboWars',
    description: 'Battle of custom-built combat bots in the arena.',
    date: 'Day 2 - 2:00 PM',
    venue: 'Main Arena',
    category: 'Technical',
    points: 200,
    registrationOpen: true,
  },
  {
    name: 'Battle of Bands',
    description: 'Live music showdown featuring top college bands from across the country.',
    date: 'Day 2 - 7:00 PM',
    venue: 'Open Air Theatre',
    category: 'Cultural',
    points: 120,
    registrationOpen: true,
  },
  {
    name: 'AI & Robotics Workshop',
    description: 'Hands-on session building autonomous perception and control pipelines.',
    date: 'Day 1 - 2:30 PM',
    venue: 'AB-1 Seminar Hall',
    category: 'Workshop',
    points: 80,
    registrationOpen: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aarohan_fest');
    await Event.deleteMany({});
    await Event.insertMany(events);
    console.log(`Seeded ${events.length} events successfully.`);
    console.log('To create an admin user, register via /api/auth/register and set role: "admin" in MongoDB.');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
