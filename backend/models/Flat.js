const mongoose = require('mongoose');

const FlatSchema = new mongoose.Schema({
    bhk: { type: Number, required: true }, // e.g., 2, 3, 4
    price: { type: Number, required: true },
    sizeSqFt: { type: Number, required: true },
    status: { type: String, enum: ['Available', 'Booked'], default: 'Available' },
    modelUrl: { type: String }, // Path to 3D model .glb file
    floorNum: { type: Number },
}, { timestamps: true });

module.exports = mongoose.model('Flat', FlatSchema);
