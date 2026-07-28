import userRepository from '../../data/user/user.repository.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppError, EmailAlreadyExistsError, UnAuthorizedError } from '../../common/errors/index.js';
import { th } from 'zod/v4/locales';

export const registerUser = async (user) => {
    const checkUser = await userRepository.checkUserAlreadyExists(user.email);
    if (checkUser) {
        throw new EmailAlreadyExistsError("User already exists");
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const userData = {
        ...user,
        password: hashedPassword
    }
    const newUser = await userRepository.createUser(userData);
    if (!newUser) {
        throw new AppError("Failed to create user", 500);
    }
    return newUser;
}

// User Login
export const authenticateUser = async (credentials) => {
    const { email, password } = credentials || {};
    if (!email || !password) {
        throw new UnAuthorizedError("Invalid Email/Password");
    }
    const user = await userRepository.findUserByEmail(email, true);
    if (!user) {
        throw new UnAuthorizedError("Invalid Email/Password");
    }
    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
        throw new UnAuthorizedError("Invalid Email/Password");
    }

    const accessToken = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "5m" });
    const refreshToken = await jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "2d" });
    const { password: _, ...userWithoutPassword } = user.toObject();
    return { user: userWithoutPassword, accessToken, refreshToken };


}

export const getCurrentUser = async (id) => {
    if (!id) {
        throw new UnAuthorizedError("User not found");
    }
    const result = await userRepository.findUserById(id);
    if (!result) {
        throw new UnAuthorizedError("User not found");
    }
    const { password, ...rest } = result._doc;
    return rest;
}

export const handleRefreshToken = async (refreshToken) => {
    const decoded = await jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await userRepository.findUserById(decoded.id);
    if (!user) {
        throw new UnAuthorizedError("User not found");
    }
    const accessToken = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "5m" });
    const newRefreshToken = await jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "2d" });
    return { accessToken, newRefreshToken };
}
