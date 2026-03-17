const { Model, DataTypes } = require('sequelize');
const sequelize = require('../database'); // Assuming you have a database connection setup

class Shift extends Model {}

Shift.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    shiftTime: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Shift',
    tableName: 'shifts',
    timestamps: false
});

module.exports = Shift;