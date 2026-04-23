require('dotenv').config();
const sequelize = require('../config/database');
require('../models'); // load all models and associations

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    await sequelize.sync({ force: false, alter: true });
    console.log('✅ Tables created/updated:');
    console.log('   - Users');
    console.log('   - Crops');
    console.log('   - Scans');

    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
})();
