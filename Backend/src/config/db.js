const sql = require('mssql/msnodesqlv8');

const config = {
    server: 'localhost',
    database: 'TanalysisDB',
    connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=TanalysisDB;Trusted_Connection=yes;TrustServerCertificate=yes;',
    driver: 'msnodesqlv8'
};

let poolPromise = sql.connect(config)
    .then(pool => {
        console.log('SQL Server connected successfully');
        return pool;
    })
    .catch(err => {
        console.error('SQL Server connection failed:', err);
        process.exit(1);
    });

module.exports = {
    sql,
    poolPromise
};