// Controller For User Authentication

import { AppError } from "../../common/errors/AppError.js";
import { authenticateUser, getCurrentUser, registerUser } from "./auth.service.js";

// Only For Testing // Server Ping
export const checkConnection = (req, res) => {
    res.status(200).json({
        success: true,
        message: "HMM!! Great sever is running perfectly"
    })
};

export const createUser = async (req, res, next) => {
    try {
        const user = req.body;
        const result = await registerUser(user);
        res.status(201).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }

}

export const login = async (req, res, next) => {
    try {

        const { accessToken, refreshToken, user } = await authenticateUser(req.body);

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 30 * 24 * 60 * 1000
        });
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            path: "/auth/refresh-token",
            maxAge: 30 * 24 * 60 * 1000
        });
        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }

}

/**
 * This function is used to check to check user authentication
 * through cookie token validation and fetching user for valid token
 * fetching through valid token
 * @param {*} req 
 * @param {*} res 
 * @param {*} next 
 */
export const me = async (req, res, next) => {
    try {
        const { id } = req.user;
        const fetchedUser = await getCurrentUser(id);
        res.status(200).json({
            success: true,
            data: fetchedUser
        });

    } catch (error) {
        next(error);
    }
}