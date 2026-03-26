import { Router, Request, Response } from "express";
import { portfolioData } from "../data/portfolio";

const router = Router();

// GET /api/portfolio - Return full portfolio data
router.get("/", (_req: Request, res: Response) => {
  res.json(portfolioData);
});

// GET /api/portfolio/career - Return career-specific data
router.get("/career", (_req: Request, res: Response) => {
  res.json({
    experience: portfolioData.experience,
    skills: portfolioData.skills,
    education: portfolioData.education,
    mentoring: portfolioData.mentoring,
    projects: portfolioData.projects,
  });
});

// GET /api/portfolio/personal - Return personal data
router.get("/personal", (_req: Request, res: Response) => {
  res.json(portfolioData.personal);
});

// GET /api/portfolio/socials - Return social links
router.get("/socials", (_req: Request, res: Response) => {
  res.json(portfolioData.socials);
});

export default router;
