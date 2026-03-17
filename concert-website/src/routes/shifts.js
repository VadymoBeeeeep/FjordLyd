const express = require('express');
const router = express.Router();
const shiftsController = require('../controllers/shifts');

// Route to get all shifts
router.get('/', shiftsController.getShifts);

// Route to assign a shift to a volunteer
router.post('/assign', shiftsController.assignShift);

module.exports = router;