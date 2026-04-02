const { sql, poolPromise } = require('./../../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const pool = await poolPromise;

    // Check if user already exists
    console.log('Checking for existing user with email:', email, 'or username:', username);
    const existingUserResult = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('email', sql.NVarChar, email)
      .query('SELECT * FROM Users WHERE Email = @email OR Username = @username');

    if (existingUserResult.recordset.length > 0) {
      console.log('User already exists');
      return res.status(409).json({
        success: false,
        message: 'User with this email or username already exists'
      });
    }

    // Hash password
    console.log('Hashing password...');
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    console.log('Creating new user in SQL...');
    const insertResult = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('email', sql.NVarChar, email)
      .input('password', sql.NVarChar, hashedPassword)
      .query('INSERT INTO Users (Username, Email, Password) OUTPUT INSERTED.UserId, INSERTED.Username, INSERTED.Email VALUES (@username, @email, @password)');

    const newUser = insertResult.recordset[0];
    console.log('User saved successfully');

    // Generate JWT
    const token = jwt.sign({ id: newUser.UserId }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: newUser.UserId,
        username: newUser.Username,
        email: newUser.Email,
        token
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message
    });
  }
};

module.exports = { registerUser };
