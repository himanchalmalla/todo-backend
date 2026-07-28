// DATABASE QUERY FOR USER
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./user.model.js";

export const createUser = async (user) => await User.create(user);

const checkUserAlreadyExists = async (email) => await User.findOne({ email });

export const findUserByEmail = async (email, includePassword = false) => {
    const query = User.findOne({ email });
    if (includePassword) {
        query.select("+password");
    };
    return await query;
}

export const findUserById = async (id) => await User.findById(id);

export const updateUser = async (id, user) => await User.findByIdAndUpdate(id, user);

export const deleteUser = async (id) => await User.findByIdAndDelete(id);

export default {
    createUser,
    checkUserAlreadyExists,
    findUserByEmail,
    findUserById,
    updateUser,
    deleteUser
}