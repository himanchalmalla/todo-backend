import userRepository from '../../data/user/user.repository.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UnAuthorizedError } from '../../common/errors/index.js';

export const registerUser = async (user) => {
    const checkUser = await userRepository.checkUserAlreadyExists(user.email);
    if (checkUser) {
        return "User Already Exists";
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, 10);
    const userData = {
        ...user,
        password: hashedPassword
    }
    return await userRepository.createUser(userData);
}

// User Login
export const authenticateUser = async (credentials) => {
    const { email, password } = credentials || {};
    if (!email || !password) {
        throw new UnAuthorizedError("Invalid Email/Password");
    }
    try {
        const user = await userRepository.findUserByEmail(email);
        if (!user) {
            throw new UnAuthorizedError("Invalid Email/Password");
        }
        const matched = await bcrypt.compare(password, user.password);
        if (!matched) {
            throw new UnAuthorizedError("Invalid Email/Password");
        }

        const accessToken = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });
        const refreshToken = await jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "30d" });
        return { user, accessToken, refreshToken };


    } catch (error) {
        throw error;
    }

}
