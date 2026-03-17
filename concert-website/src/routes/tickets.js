const express = require('express');
const router = express.Router();
const ticketsController = require('../controllers/tickets');

// Route to get available tickets
router.get('/', ticketsController.getTickets);

// Route to purchase a ticket
router.post('/purchase', ticketsController.purchaseTicket);

module.exports = router;