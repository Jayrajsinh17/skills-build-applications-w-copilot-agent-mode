import mongoose from 'mongoose';
import { Activity } from '../models/Activity';
import { LeaderboardEntry } from '../models/LeaderboardEntry';
import { Team } from '../models/Team';
import { User } from '../models/User';
import { Workout } from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await User.deleteMany({});
    await Team.deleteMany({});
    await Activity.deleteMany({});
    await LeaderboardEntry.deleteMany({});
    await Workout.deleteMany({});

    const users = await User.insertMany([
      { name: 'Ava', email: 'ava@example.com', role: 'captain' },
      { name: 'Noah', email: 'noah@example.com', role: 'member' },
      { name: 'Mia', email: 'mia@example.com', role: 'member' },
    ]);

    await Team.insertMany([
      { name: 'River Runners', sport: 'Running', members: [users[0]._id, users[1]._id] },
      { name: 'Peak Cyclists', sport: 'Cycling', members: [users[2]._id] },
    ]);

    await Activity.insertMany([
      { user: users[0]._id, type: 'Run', durationMinutes: 35, distanceKm: 5.2, notes: 'Morning run' },
      { user: users[1]._id, type: 'Strength', durationMinutes: 45, notes: 'Gym session' },
    ]);

    await LeaderboardEntry.insertMany([
      { user: users[0]._id, score: 980, rank: 1 },
      { user: users[1]._id, score: 870, rank: 2 },
      { user: users[2]._id, score: 760, rank: 3 },
    ]);

    await Workout.insertMany([
      { name: 'HIIT Cardio', difficulty: 'Intermediate', durationMinutes: 25, focus: 'Cardio' },
      { name: 'Core Blast', difficulty: 'Beginner', durationMinutes: 20, focus: 'Core' },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
