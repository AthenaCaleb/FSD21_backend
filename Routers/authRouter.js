import express from 'express';
import {
    registerContributor,
    registerAdmin,
    loginUser,
    logoutUser,
    getUser
} from '../Controller/authController.js';
import { authMiddleware } from '../Middleware/authMiddleware.js';

const authRouter = express.Router();

// Public routes
authRouter.post("/register-contributor", registerContributor);
authRouter.post("/register-admin", registerAdmin);
authRouter.post("/login", loginUser);

// Protected routes
authRouter.post("/logout", authMiddleware, logoutUser);
authRouter.get("/user", authMiddleware, getUser);

export default authRouter;
