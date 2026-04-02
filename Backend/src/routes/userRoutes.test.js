const express = require('express');
const request = require('supertest');
const userRoutes = require('./userRoutes');

// Mock Middlewares and Controllers
jest.mock('../middleware/authMiddleware', () => ({
    protect: (req, res, next) => next(),
}));

jest.mock('../controllers/user/registerController', () => ({
    registerUser: (req, res) => res.status(201).json({ message: 'Register route hit' }),
}));

jest.mock('../controllers/user/loginController', () => ({
    loginUser: (req, res) => res.status(200).json({ message: 'Login route hit' }),
}));

jest.mock('../controllers/user/ForgotPasswordController', () => ({
    forgotPaaword: (req, res) => res.status(200).json({ message: 'Forgot password route hit' }),
}));

jest.mock('../controllers/user/ResetPasswordController', () => ({
    resetPassword: (req, res) => res.status(200).json({ message: 'Reset password route hit' }),
}));

jest.mock('../controllers/user/logoutController', () => ({
    userLogout: (req, res) => res.status(200).json({ message: 'Logout route hit' }),
}));

jest.mock('../controllers/user/wipeDataController', () => ({
    wipeUserData: (req, res) => res.status(200).json({ message: 'Wipe data route hit' }),
}));

jest.mock('../controllers/user/changePasswordController', () => ({
    changePassword: (req, res) => res.status(200).json({ message: 'Change password route hit' }),
}));

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

describe('User Routes', () => {
    it('POST /api/users/register should call registerUser controller', async () => {
        const response = await request(app).post('/api/users/register');
        expect(response.status).toBe(201);
        expect(response.body.message).toBe('Register route hit');
    });

    it('POST /api/users/login should call loginUser controller', async () => {
        const response = await request(app).post('/api/users/login');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Login route hit');
    });

    it('POST /api/users/forgot-password should call forgotPaaword controller', async () => {
        const response = await request(app).post('/api/users/forgot-password');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Forgot password route hit');
    });

    it('POST /api/users/reset-password should call resetPassword controller', async () => {
        const response = await request(app).post('/api/users/reset-password');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Reset password route hit');
    });

    it('POST /api/users/logout should call userLogout controller', async () => {
        const response = await request(app).post('/api/users/logout');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Logout route hit');
    });

    it('DELETE /api/users/wipe-data should call wipeUserData controller through protect middleware', async () => {
        const response = await request(app).delete('/api/users/wipe-data');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Wipe data route hit');
    });

    it('PUT /api/users/change-password should call changePassword controller through protect middleware', async () => {
        const response = await request(app).put('/api/users/change-password');
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Change password route hit');
    });
});
