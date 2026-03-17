const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database'); // Assuming you have a database connection setup

class Ticket extends Model {}

Ticket.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    eventId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    purchaseTime: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Ticket'
});

module.exports = Ticket;