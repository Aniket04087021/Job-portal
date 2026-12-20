import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import isRecruiter from "../middlewares/isRecruiter.js";
import { getCompany, getCompanyById, registerCompany, updateCompany } from "../controllers/company.controller.js";

const router = express.Router();

// Register a new company
router.route("/register").post(isAuthenticated, isRecruiter, registerCompany);

// Get all companies for the logged-in user
router.route("/get").get(isAuthenticated, isRecruiter, getCompany);

// Get company by its ID
router.route("/get/:id").get(isAuthenticated, isRecruiter, getCompanyById);

// Update company by its ID
router.route("/update/:id").put(isAuthenticated, isRecruiter, updateCompany);

export default router;
