const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Crop = sequelize.define('Crop', {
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
  cropName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cropType: {
    type: DataTypes.STRING
  },
  plantingDate: {
    type: DataTypes.DATE
  },
  expectedHarvestDate: {
    type: DataTypes.DATE
  },
  area: {
    type: DataTypes.FLOAT
  },
  status: {
    type: DataTypes.ENUM('planted', 'growing', 'harvested', 'diseased'),
    defaultValue: 'planted'
  }
}, {
  timestamps: true
});

module.exports = Crop;
