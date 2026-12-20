import express from "express";
import { register, login, logout, updateProfile, uploadResume } from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { resumeUpload } from "../middlewares/multer.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/update").post(isAuthenticated,updateProfile);
router.route("/profile/resume").post(isAuthenticated, resumeUpload, uploadResume);

export default router;