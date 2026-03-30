const express = require('express');
const Application = require('../models/Application');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Submit a new partner application
router.post('/', async (req, res) => {
    try {
        const app = new Application(req.body);
        await app.save();
        res.status(201).json(app);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Admin ONLY: Get all applications
router.get('/', protect, admin, async (req, res) => {
    try {
        const apps = await Application.find().sort({ createdAt: -1 });
        res.json(apps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin ONLY: Allocate slot to an application
router.put('/:id/allocate', protect, admin, async (req, res) => {
    try {
        const { slot } = req.body;
        const app = await Application.findByIdAndUpdate(req.params.id, {
            status: 'Approved',
            allocatedSlot: slot
        }, { new: true });
        res.json(app);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
