import { Router, Request, Response, NextFunction } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { chatWithAI } from "../services/ai";
import { transcribeAudio, generateSpeech } from "../services/voice";

const router = Router();

const upload = multer({
  dest: path.join(__dirname, "../../uploads"),
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB limit
});

// POST /api/chat - Text chat endpoint
router.post(
  "/",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== "string") {
        res.status(400).json({ error: { message: "Message is required and must be a string" } });
        return;
      }

      const response = await chatWithAI(message, history);
      res.json({ response });
    } catch (error) {
      next(error);
    }
  }
);

// POST /api/chat/voice - Voice chat endpoint
router.post(
  "/voice",
  upload.single("audio"),
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    let uploadedFilePath: string | undefined;

    try {
      if (!req.file) {
        res.status(400).json({ error: { message: "Audio file is required" } });
        return;
      }

      uploadedFilePath = req.file.path;

      // Transcribe audio to text using Whisper
      const transcribedText = await transcribeAudio(uploadedFilePath);

      if (!transcribedText || transcribedText.trim().length === 0) {
        res.status(400).json({ error: { message: "Could not transcribe audio. Please try again." } });
        return;
      }

      // Get AI response using the transcribed text
      const history = req.body.history ? JSON.parse(req.body.history) : undefined;
      const aiResponse = await chatWithAI(transcribedText, history);

      // Generate speech from AI response
      const audioFileName = await generateSpeech(aiResponse);
      const audioUrl = `/audio/${audioFileName}`;

      res.json({
        response: aiResponse,
        transcription: transcribedText,
        audioUrl,
      });
    } catch (error) {
      next(error);
    } finally {
      // Clean up uploaded file
      if (uploadedFilePath && fs.existsSync(uploadedFilePath)) {
        fs.unlinkSync(uploadedFilePath);
      }
    }
  }
);

export default router;
