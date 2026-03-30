const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    category: { type: String, required: true },
    experience: { type: Number, required: true },
    city: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    allocatedSlot: { type: String, default: 'Not assigned yet' }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
