const { sql, poolPromise } = require('../config/db');

const getAccounts = async (req, res) => {
    try {
        const { userId } = req.params;
        const pool = await poolPromise;
        const result = await pool.request()
            .input('UserId', sql.Int, userId)
            .query('SELECT * FROM Accounts WHERE UserId = @UserId ORDER BY CreatedAt DESC');

        res.json({
            success: true,
            accounts: result.recordset
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

const addAccount = async (req, res) => {
    try {
        const {
            userId,
            accountName,
            broker,
            accountType,
            status,
            initialBalance,
            currentBalance,
            currency,
            notes
        } = req.body;

        const pool = await poolPromise;
        const result = await pool.request()
            .input('UserId', sql.Int, userId)
            .input('AccountName', sql.NVarChar, accountName)
            .input('Broker', sql.NVarChar, broker)
            .input('AccountType', sql.NVarChar, accountType)
            .input('Status', sql.NVarChar, status)
            .input('InitialBalance', sql.Decimal(18, 2), initialBalance)
            .input('CurrentBalance', sql.Decimal(18, 2), currentBalance || initialBalance)
            .input('Currency', sql.NVarChar, currency)
            .input('Notes', sql.NVarChar, notes)
            .query(`
                INSERT INTO Accounts (UserId, AccountName, Broker, AccountType, Status, InitialBalance, CurrentBalance, Currency, Notes)
                OUTPUT INSERTED.*
                VALUES (@UserId, @AccountName, @Broker, @AccountType, @Status, @InitialBalance, @CurrentBalance, @Currency, @Notes)
            `);

        res.status(201).json({
            success: true,
            account: result.recordset[0]
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

const updateAccountStatus = async (req, res) => {
    try {
        const { accountId } = req.params;
        const { status } = req.body;

        const pool = await poolPromise;
        await pool.request()
            .input('AccountId', sql.Int, accountId)
            .input('Status', sql.NVarChar, status)
            .query('UPDATE Accounts SET Status = @Status, UpdatedAt = GETDATE() WHERE AccountId = @AccountId');

        res.json({ success: true, message: 'Account status updated successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

const deleteAccount = async (req, res) => {
    try {
        const { accountId } = req.params;
        const pool = await poolPromise;

        // Note: In a real app, we might want to prevent deleting accounts with trades
        // or cascade delete trades. For now, we'll just delete the account.
        await pool.request()
            .input('AccountId', sql.Int, accountId)
            .query('DELETE FROM Accounts WHERE AccountId = @AccountId');

        res.json({ success: true, message: 'Account deleted successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = {
    getAccounts,
    addAccount,
    updateAccountStatus,
    deleteAccount
};
