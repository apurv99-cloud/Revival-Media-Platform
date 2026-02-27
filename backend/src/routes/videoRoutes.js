import express from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { getUploadURL, saveVideo } from "../controllers/videoController.js";

const router = express.Router();

router.post("/generate-upload-url", authenticateUser, getUploadURL);
router.post("/save-video", authenticateUser, saveVideo);

export default router;