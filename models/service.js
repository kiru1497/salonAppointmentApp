const { DataTypes } = require("sequelize");
const { sequelize } = require("../utils/db");

const Service = sequelize.define("Service", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
  },

  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },

  duration: {
    type: DataTypes.STRING, // "30 mins", "1 hour"
    allowNull: false,
  },

  category: {
    type: DataTypes.STRING, // Featured, Haircut, etc.
    allowNull: false,
  },
});

module.exports = Service;
