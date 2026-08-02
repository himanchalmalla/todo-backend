import { Router } from "express";
import authRouter from "../modules/auth/auth.routes.js";
import imageRouter from "../modules/image/image.route.js";
import authMiddleware from "../common/middleware/auth.middleware.js";
import userRouter from "../modules/users/user.routes.js";
import taskRouter from "../modules/todos/todos.routes.js"
const router = Router();

router.use("/auth", authRouter);
router.use("/image", authMiddleware, imageRouter);
router.use('/user', authMiddleware, userRouter);
router.use('/task', authMiddleware, taskRouter)

export default router;