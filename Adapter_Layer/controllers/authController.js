import AuthService from '../services/authService.js';

class AuthController {
    static async registerStudent(req, res) {
        try {
            const studentProfile = req.body;
            const result = await AuthService.registerStudent(studentProfile);
            return res.status(201).json(result);
        } catch (error) {
            return res.status(error.statusCode || 500).json({ error: error.message });
        }
    }

    static async getStudentById(req, res) {
        try {
            const { id } = req.params;
            const result = await AuthService.getStudentById(id);
            return res.status(200).json(result);
        } catch (error) {
            return res.status(error.statusCode || 500).json({ error: error.message });
        }
    }

    static async getAllStudents(req, res) {
        try {
            const result = await AuthService.getAllStudents();
            return res.status(200).json(result);
        } catch (error) {
            return res.status(error.statusCode || 500).json({ error: error.message });
        }
    }
}

export default AuthController;
