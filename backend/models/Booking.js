const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    flat: { type: mongoose.Schema.Types.ObjectId, ref: 'Flat', required: true },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Failed'], default: 'Pending' },
    amount: { type: Number, required: true },
    aadhaar: { type: String } // Optional
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
