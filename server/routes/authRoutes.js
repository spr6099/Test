import express from "express";
import { login, register } from "../controller/authController.js";
import { registerValidation } from "../validations/authValidation.js";
import validateRequest from "../middleware/validateResult.js";

const router = express.Router();

router.post("/register", registerValidation, validateRequest, register);
router.post("/login", login);

export default router;
