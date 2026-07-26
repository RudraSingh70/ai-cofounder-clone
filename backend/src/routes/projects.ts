import express from "express";
import crypto from "crypto";
import { getUserProjects, createProject, Project } from "../utils/db";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = express.Router();

// Get all projects for current user
router.get("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const userProjects = await getUserProjects(req.userId as string);
    res.json(userProjects);
  } catch (error: any) {
    console.error("Fetch projects error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Create a new project (Mock AI Validation)
router.post("/", authenticate, async (req: AuthRequest, res) => {
  const { ideaText } = req.body;

  if (!ideaText) {
    return res.status(400).json({ error: "Idea text is required to validate." });
  }

  try {
    // Mock AI Validation Generator
    const mockTags = ["SaaS Tool", "Mobile App", "Physical Product", "Marketplace", "Service"];
    const randomTag = mockTags[Math.floor(Math.random() * mockTags.length)];
    
    const mockEmojis = ["🚀", "💡", "📦", "🤖", "📊"];
    const randomEmoji = mockEmojis[Math.floor(Math.random() * mockEmojis.length)];

    // Generate a project name based on a simple algorithm (extract words)
    const words = ideaText.split(" ").filter((w: string) => w.length > 4);
    const name = words.length > 0 ? (words[0].charAt(0).toUpperCase() + words[0].slice(1)) + "AI" : "Project " + Math.floor(Math.random() * 1000);

    const newProject = await createProject({
      id: crypto.randomUUID(),
      userId: req.userId as string,
      name,
      tag: randomTag,
      description: ideaText,
      emoji: randomEmoji,
      validated: true,
      milestones: [
        "Market Size validated",
        "Competitor analysis",
        "Initial landing page generated"
      ],
      competitors: [
        { name: "Legacy System A", gap: "No automated API integrations" },
        { name: "Manual Agency", gap: "Too expensive and slow for SMEs" }
      ],
      marketDemandScore: 85 + Math.floor(Math.random() * 15), // 85-99
      auditedChannels: [
        { name: "Reddit (r/entrepreneur)", threads: 142, sentiment: "Seeking alternatives" },
        { name: "Twitter / X", threads: 56, sentiment: "High frustration with current tools" }
      ]
    });

    res.status(201).json(newProject);
  } catch (error: any) {
    console.error("Create project error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

export default router;
