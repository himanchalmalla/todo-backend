import { updateProfile } from "./user.service.js";


export const updateUserProfile = async (req, res, next) => {
    try {
        const user = req.body;
        const { id } = req.user;
        const result = await updateProfile(id, user);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        next(error);
    }
}