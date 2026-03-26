import { Router, Request, Response, NextFunction } from "express";
import { sendContactEmail } from "../services/email";

const router = Router();

router.post(
  "/",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, email, message } = req.body;

      if (!name || !email || !message) {
        res.status(400).json({ error: { message: "Name, email, and message are required" } });
        return;
      }

      await sendContactEmail({ name, email, message });
      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
