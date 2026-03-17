const Ticket = require('../models/ticket');

exports.getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.findAll(); // Assuming a method to retrieve all tickets
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving tickets', error });
    }
};

exports.purchaseTicket = async (req, res) => {
    const { userId, eventId } = req.body;
    try {
        const ticket = await Ticket.create({ userId, eventId, purchaseTime: new Date() }); // Assuming a method to create a ticket
        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: 'Error purchasing ticket', error });
    }
};