const oracledb = require('oracledb');

// Oracle DB Configuration
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

async function getDBConnection() {
  try {
    const connection = await oracledb.getConnection({
      user: 'your_oracle_username',
      password: 'your_oracle_password',
      connectString: 'localhost/XE' // e.g., Oracle Express Edition
    });
    console.log('✅ Connected to Oracle Database');
    return connection;
  } catch (err) {
    console.error('❌ Database connection error:', err);
  }
}

// Export for use in server logic
module.exports = { getDBConnection };