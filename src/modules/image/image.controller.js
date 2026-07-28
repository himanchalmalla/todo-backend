import { getUploadSignature } from "./image.service.js";


export const getSignedUrl = async (req, res, next) => {
    try {

        const result = await getUploadSignature();
        res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        next(error);
    }
}