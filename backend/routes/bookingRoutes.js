const express = require('express');
const Booking = require('../models/Booking');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Book a service
router.post('/', protect, async (req, res) => {
    try {
        const newBooking = new Booking({
            ...req.body,
            userId: req.user._id
        });
        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc Get current user's bookings
// @access Private
router.get('/mybookings', protect, async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id })
            .populate('serviceId')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc Get all bookings
// @access Private/Admin
router.get('/', protect, admin, async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('serviceId')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc Update booking status (Admin Accept)
// @access Private/Admin
router.put('/:id/status', protect, admin, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (booking) {
            booking.status = req.body.status || 'Confirmed';
            const updatedBooking = await booking.save();
            res.json(updatedBooking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
