const Shift = require('../models/shift');

// Function to assign a shift to a volunteer
exports.assignShift = async (req, res) => {
    const { userId, shiftTime } = req.body;
    try {
        const newShift = await Shift.create({ userId, shiftTime });
        res.status(201).json({ message: 'Shift assigned successfully', shift: newShift });
    } catch (error) {
        res.status(500).json({ message: 'Error assigning shift', error });
    }
};

// Function to get all shifts
exports.getShifts = async (req, res) => {
    try {
        const shifts = await Shift.findAll();
        res.status(200).json(shifts);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving shifts', error });
    }
};