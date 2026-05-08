import AuthAdapter from '../adapters/authAdapter.js';

class AuthService {
    static async registerStudent(studentProfile) {
        const { firstName, lastName, dob, course, major, status } = studentProfile;

        if (!firstName || !lastName || !dob || !course || !major || !status) {
            const error = new Error("All fields are required");
            error.statusCode = 400;
            throw error;
        }

        return await AuthAdapter.create(studentProfile);
    }

    static async getStudentById(id) {
        return await AuthAdapter.getById(id);
    }

    static async getAllStudents() {
        return await AuthAdapter.getAll();
    }
}

export default AuthService;
