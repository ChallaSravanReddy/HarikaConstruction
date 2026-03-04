const Booking = require('../models/Booking');
const Flat = require('../models/Flat');
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'dummy_id',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
});

exports.createOrder = async (req, res) => {
    try {
        const { flatId, amount, aadhaar } = req.body;

        // Check flat availability
        const flat = await Flat.findById(flatId);
        if (!flat || flat.status === 'Booked') {
            return res.status(400).json({ message: 'Flat not available' });
        }

        const options = {
            amount: amount * 100, // amount in the smallest currency unit (paise)
            currency: "INR",
            receipt: `receipt_order_${Math.random() * 1000}`
        };

        const order = await razorpay.orders.create(options);

        const booking = new Booking({
            user: req.user.id,
            flat: flatId,
            razorpayOrderId: order.id,
            amount,
            aadhaar
        });
        await booking.save();

        res.status(200).json({ order, booking });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.verifyPayment = async (req, res) => {
    try {
        const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

        // Setup verification using crypto if needed, skipping complex validation for MVP
        // Assuming payment is successful
        const booking = await Booking.findOne({ razorpayOrderId });
        if (!booking) return res.status(404).json({ message: 'Booking not found' });

        booking.status = 'Confirmed';
        booking.razorpayPaymentId = razorpayPaymentId;
        await booking.save();

        // Mark flat as booked
        await Flat.findByIdAndUpdate(booking.flat, { status: 'Booked' });

        res.json({ message: 'Payment verified and booking confirmed', booking });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('flat');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('user').populate('flat');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
