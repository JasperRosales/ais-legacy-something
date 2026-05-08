import sql from '../config/db.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const ADAPTER_URL = process.env.ADAPTER_URL || 'http://localhost:4000';

class UserModel {
    static async createUser(userProfile, email, password) {
        if (!email || !password) {
            const error = new Error('Email and Password are required.');
            error.statusCode = 400;
            throw error;
        }

        if (!validator.isEmail(email)) {
            const error = new Error('Invalid email address.');
            error.statusCode = 400;
            throw error;
        }

        if (password.length < 6) {
            const error = new Error('Password must be at least 6 characters.');
            error.statusCode = 400;
            throw error;
        }

        const existingUser = await sql`SELECT email FROM users WHERE email = ${email}`;

        if (existingUser.length > 0) {
            const error = new Error(`The email ${email} is already in use.`);
            error.statusCode = 400;
            throw error;
        }

        const response = await fetch(`${ADAPTER_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userProfile)
        });

        const result = await response.json();

        if (!response.ok) {
            const error = new Error(result.error || 'Failed to register student in legacy system');
            error.statusCode = response.status;
            throw error;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await sql`
            INSERT INTO users (email, password)
            VALUES (${email}, ${hashedPassword})
            RETURNING id
        `;

        return { insertId: newUser[0].id, legacyStudent: result };
    }

    static async login(email, password) {
        if (!email || !password) {
            const error = new Error('Email and password are required.');
            error.statusCode = 400;
            throw error;
        }

        const user = await sql`SELECT * FROM users WHERE email = ${email}`;

        if (user.length === 0) {
            const error = new Error(`An account with the email ${email} does not exist.`);
            error.statusCode = 400;
            throw error;
        }

        const validPassword = await bcrypt.compare(password, user[0].password);

        if (!validPassword) {
            const error = new Error('Incorrect password.');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign(
            { id: user[0].id },
            process.env.SECRET,
            { expiresIn: '3h' }
        );

        return token;
    }

    static async getUser(id) {
        const userId = Number.parseInt(id, 10);
        if (Number.isNaN(userId)) {
            throw new Error('Invalid id');
        }
        const user = await sql`SELECT id, email FROM users WHERE id = ${userId}`;
        return user;
    }

    static async getAllUsers() {
        const users = await sql`SELECT id, email FROM users ORDER BY id`;
        return users;
    }
}

export default UserModel;
