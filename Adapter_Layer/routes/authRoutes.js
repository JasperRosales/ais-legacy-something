import AuthController from '../controllers/authController.js';
import express from "express";

const authRoutes = express.Router();

authRoutes.post('/register', AuthController.registerStudent);
authRoutes.get('/students', AuthController.getAllStudents);
authRoutes.get('/students/:id', AuthController.getStudentById);

export default authRoutes;
