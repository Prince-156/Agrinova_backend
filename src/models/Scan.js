const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Scan = sequelize.define('Scan', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  cropId: {
    type: DataTypes.UUID,
    references: {
      model: 'Crops',
      key: 'id'
    }
  },
  imagePath: {
    type: DataTypes.STRING,
    allowNull: false
  },
  diseaseDetected: {
    type: DataTypes.STRING
  },
  confidence: {
    type: DataTypes.FLOAT
  },
  treatment: {
    type: DataTypes.TEXT
  },
  severity: {
    type: DataTypes.ENUM('low', 'medium', 'high'),
    defaultValue: 'low'
  },
  analysisResult: {
    type: DataTypes.JSON
  }
}, {
  timestamps: true
});

module.exports = Scan;
