-- optimizeDb.sql
-- This script adds indexes to the database to improve performance
-- specifically for the most common queries used in the dashboard.

-- 1. Index on UserId in the Trades table.
-- The dashboard frequently queries all trades for a specific user.
IF NOT EXISTS (
    SELECT * 
    FROM sys.indexes 
    WHERE name = 'IX_Trades_UserId' 
    AND object_id = OBJECT_ID('Trades')
)
BEGIN
    CREATE INDEX IX_Trades_UserId ON Trades(UserId);
END
GO

-- 2. Index on OpenDate in the Trades table.
-- The dashboard frequently sorts trades by OpenDate for the equity curve and history.
IF NOT EXISTS (
    SELECT * 
    FROM sys.indexes 
    WHERE name = 'IX_Trades_OpenDate' 
    AND object_id = OBJECT_ID('Trades')
)
BEGIN
    CREATE INDEX IX_Trades_OpenDate ON Trades(OpenDate DESC);
END
GO

-- 3. Composite Index on UserId and OpenDate in Trades
-- Since we often filter by UserId AND sort by OpenDate (e.g., in getTrades)
IF NOT EXISTS (
    SELECT * 
    FROM sys.indexes 
    WHERE name = 'IX_Trades_UserId_OpenDate' 
    AND object_id = OBJECT_ID('Trades')
)
BEGIN
    CREATE INDEX IX_Trades_UserId_OpenDate ON Trades(UserId, OpenDate DESC);
END
GO

-- 4. Index on UserId in the Accounts table.
IF NOT EXISTS (
    SELECT * 
    FROM sys.indexes 
    WHERE name = 'IX_Accounts_UserId' 
    AND object_id = OBJECT_ID('Accounts')
)
BEGIN
    CREATE INDEX IX_Accounts_UserId ON Accounts(UserId);
END
GO
