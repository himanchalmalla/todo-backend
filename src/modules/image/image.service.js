import cloudinary from "../../config/cloudinary.js";


export const getUploadSignature = async () => {
    const timeStamp = Math.round(new Date().getTime() / 1000);
    const folder = "todo-app/users";

    const signature = await cloudinary.utils.api_sign_request({
        timestamp: timeStamp,
        folder: folder
    }, process.env.CLOUDINARY_API_SECRET);

    return {
        timestamp: timeStamp,
        signature: signature,
        folder: folder,
        apiKey: process.env.CLOUDINARY_API_KEY,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME
    };
}