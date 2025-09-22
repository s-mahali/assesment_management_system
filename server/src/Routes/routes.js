import express from "express";
import { authCheckController, generate_report, login, logout, signup } from "../Controllers/controllers.js";
import { authCheck } from "../Middleware/authCheck.js";

const router = express.Router();


// auth

router.post("/signup" , signup)
router.post("/login" , login)
router.post("/logout" , logout)


// /generate-report


router.get("/generate-report/:session_id", authCheck, generate_report)

// authCheck

router.get("/auth-check" , authCheck , authCheckController)

export default router;