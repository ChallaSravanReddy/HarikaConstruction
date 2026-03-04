const Flat = require('../models/Flat');

exports.getFlats = async (req, res) => {
    try {
        const flats = await Flat.find();
        res.json(flats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getFlatById = async (req, res) => {
    try {
        const flat = await Flat.findById(req.params.id);
        if (!flat) return res.status(404).json({ message: 'Flat not found' });
        res.json(flat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin only (assuming auth middleware is used selectively)
exports.createFlat = async (req, res) => {
    try {
        const newFlat = new Flat(req.body);
        await newFlat.save();
        res.status(201).json(newFlat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateFlatStatus = async (req, res) => {
    try {
        const flat = await Flat.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        res.json(flat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
