"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Activity_1 = require("../models/Activity");
const LeaderboardEntry_1 = require("../models/LeaderboardEntry");
const Team_1 = require("../models/Team");
const User_1 = require("../models/User");
const Workout_1 = require("../models/Workout");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await User_1.User.deleteMany({});
        await Team_1.Team.deleteMany({});
        await Activity_1.Activity.deleteMany({});
        await LeaderboardEntry_1.LeaderboardEntry.deleteMany({});
        await Workout_1.Workout.deleteMany({});
        const users = await User_1.User.insertMany([
            { name: 'Ava', email: 'ava@example.com', role: 'captain' },
            { name: 'Noah', email: 'noah@example.com', role: 'member' },
            { name: 'Mia', email: 'mia@example.com', role: 'member' },
        ]);
        await Team_1.Team.insertMany([
            { name: 'River Runners', sport: 'Running', members: [users[0]._id, users[1]._id] },
            { name: 'Peak Cyclists', sport: 'Cycling', members: [users[2]._id] },
        ]);
        await Activity_1.Activity.insertMany([
            { user: users[0]._id, type: 'Run', durationMinutes: 35, distanceKm: 5.2, notes: 'Morning run' },
            { user: users[1]._id, type: 'Strength', durationMinutes: 45, notes: 'Gym session' },
        ]);
        await LeaderboardEntry_1.LeaderboardEntry.insertMany([
            { user: users[0]._id, score: 980, rank: 1 },
            { user: users[1]._id, score: 870, rank: 2 },
            { user: users[2]._id, score: 760, rank: 3 },
        ]);
        await Workout_1.Workout.insertMany([
            { name: 'HIIT Cardio', difficulty: 'Intermediate', durationMinutes: 25, focus: 'Cardio' },
            { name: 'Core Blast', difficulty: 'Beginner', durationMinutes: 20, focus: 'Core' },
        ]);
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
