-- Create Users table
CREATE TABLE Users (
    UserId INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(50) UNIQUE NOT NULL,
    Email NVARCHAR(100) UNIQUE NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    CreatedAt DATETIME DEFAULT GETDATE(),
    IsActive BIT DEFAULT 0
);

-- Create Trades table
CREATE TABLE Trades (
    TradeId INT PRIMARY KEY IDENTITY(1,1),
    UserId INT FOREIGN KEY REFERENCES Users(UserId),
    Symbol NVARCHAR(20) NOT NULL,
    Side NVARCHAR(10) CHECK (Side IN ('BUY', 'SELL')) NOT NULL,
    Quantity DECIMAL(18, 8) NOT NULL,
    OpenDate DATE NOT NULL,
    CloseDate DATE NULL,
    EntryPrice DECIMAL(18, 8) NULL,
    ExitPrice DECIMAL(18, 8) NULL,
    StopLoss DECIMAL(18, 8) NULL,
    TakeProfit DECIMAL(18, 8) NULL,
    Commission DECIMAL(18, 4) NULL,
    Fees DECIMAL(18, 4) NULL,
    RiskAmount DECIMAL(18, 4) NULL,
    RiskReward DECIMAL(18, 4) NULL,
    Pnl DECIMAL(18, 4) DEFAULT 0,
    SetupType NVARCHAR(64) NULL,
    Timeframe NVARCHAR(32) NULL,
    MarketCondition NVARCHAR(64) NULL,
    TradingSession NVARCHAR(32) NULL,
    TradeGrade NVARCHAR(10) NULL,
    Confidence INT NULL,
    SetupQuality INT NULL,
    Execution INT NULL,
    EmotionalState NVARCHAR(128) NULL,
    
    -- Psychology (Flattened for simplicity)
    Greed BIT DEFAULT 0,
    Fear BIT DEFAULT 0,
    Fomo BIT DEFAULT 0,
    Revenge BIT DEFAULT 0,
    Overconfidence BIT DEFAULT 0,
    Patience BIT DEFAULT 0,
    
    PreTradeNotes NVARCHAR(MAX) NULL,
    PostTradeNotes NVARCHAR(MAX) NULL,
    Status NVARCHAR(20) CHECK (Status IN ('OPEN', 'CLOSED', 'PARTIAL', 'CANCELLED', NULL)),
    
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- Helper tables for arrays
CREATE TABLE TradeArrays (
    ArrayId INT PRIMARY KEY IDENTITY(1,1),
    TradeId INT FOREIGN KEY REFERENCES Trades(TradeId),
    Category NVARCHAR(50), -- 'Mistake', 'Lesson', 'News', 'Economic', 'Tag'
    Value NVARCHAR(255)
);

CREATE TABLE TradeImages (
    ImageId INT PRIMARY KEY IDENTITY(1,1),
    TradeId INT FOREIGN KEY REFERENCES Trades(TradeId),
    ExternalId NVARCHAR(100),
    Url NVARCHAR(2048),
    Base64Data NVARCHAR(MAX),
    Timeframe NVARCHAR(32),
    Description NVARCHAR(256)
);
