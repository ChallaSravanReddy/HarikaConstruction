/**
 * Seed script: run `node seed.js` to populate dummy flats
 * Usage: cd backend && node seed.js
 */
const mongoose = require('mongoose');
const Flat = require('./models/Flat');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/harika_constructions';

const flats = [
    { bhk: 2, price: 5500000, sizeSqFt: 1200, status: 'Available', floorNum: 1, modelUrl: '' },
    { bhk: 2, price: 5800000, sizeSqFt: 1260, status: 'Available', floorNum: 2, modelUrl: '' },
    { bhk: 3, price: 8500000, sizeSqFt: 1800, status: 'Available', floorNum: 4, modelUrl: '' },
    { bhk: 3, price: 9000000, sizeSqFt: 1950, status: 'Available', floorNum: 7, modelUrl: '' },
    { bhk: 4, price: 12000000, sizeSqFt: 2500, status: 'Booked', floorNum: 10, modelUrl: '' },
    { bhk: 4, price: 13500000, sizeSqFt: 2700, status: 'Available', floorNum: 12, modelUrl: '' },
];

async function seed() {
    await mongoose.connect(MONGO_URI);
    await Flat.deleteMany({});
    await Flat.insertMany(flats);
    console.log('✅ Seeded', flats.length, 'flats successfully!');
    process.exit(0);
}

seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
