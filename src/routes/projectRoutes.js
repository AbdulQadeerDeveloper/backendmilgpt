import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { submitProject } from "../controllers/projectController.js";

const router = express.Router();

// POST /api/projects/submit
router.post("/submit", upload.single("file"), submitProject);

export default router;
