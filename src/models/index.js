const User = require('./User');
const Crop = require('./Crop');
const Scan = require('./Scan');

// User associations
User.hasMany(Crop, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(Scan, { foreignKey: 'userId', onDelete: 'CASCADE' });

// Crop associations
Crop.belongsTo(User, { foreignKey: 'userId' });
Crop.hasMany(Scan, { foreignKey: 'cropId', onDelete: 'SET NULL' });

// Scan associations
Scan.belongsTo(User, { foreignKey: 'userId' });
Scan.belongsTo(Crop, { foreignKey: 'cropId' });

module.exports = { User, Crop, Scan };
