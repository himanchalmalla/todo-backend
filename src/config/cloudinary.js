import { v2 as cloudinary } from "cloudinary";
import { AppError } from '../common/errors/index.js';
import dotenv from "dotenv";

dotenv.config();

const requireEnv = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET"
]

const missingEnv = requireEnv.find(env => !process.env[env]);

if (missingEnv) {
    throw new AppError(`Internal Server Error ${missingEnv}`, 503);
}

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
})

export default cloudinary;



