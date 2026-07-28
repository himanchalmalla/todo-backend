import { Router } from "express";
import authRouter from "../modules/auth/auth.routes.js";
import imageRouter from "../modules/image/image.route.js";
import authMiddleware from "../common/middleware/auth.middleware.js";
import userRouter from "../modules/users/user.routes.js";
const router = Router();

router.use("/auth", authRouter);
router.use("/image", authMiddleware, imageRouter);
router.use('/user', authMiddleware, userRouter);

export default router;