import express, { Request, Response } from "express";
import axios from "axios";

const router = express.Router();

// Default API key from environment
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Fallback image prompts - used when API key not available
const FALLBACK_IMAGES = {
  hero: "/api/placeholder/1200/600?text=LifeTrace%2B%20GIS%20Hazard%20Mapping",
  simulation: "/api/placeholder/800/400?text=AI%20Hazard%20Detection%20Simulation",
  map: "/api/placeholder/800/400?text=GIS%20Hazard%20Map%20Grid",
  detection: "/api/placeholder/600/400?text=Survivor%20Detection%20Grid",
  voice: "/api/placeholder/800/400?text=AI%20Voice%20Synthesis%20System",
  mesh: "/api/placeholder/800/400?text=Mesh%20Network%20Communication",
  alert: "/api/placeholder/600/300?text=Hazard%20Alert%20System",
};

interface ImageRequest {
  prompt: string;
  size?: "1024x1024" | "1792x1024" | "1024x1792";
}

/**
 * POST /api/generate-image
 * Generate an image using DALL-E 3
 */
router.post("/generate-image", async (req: Request, res: Response) => {
  try {
    const { prompt, size = "1024x1024" } = req.body as ImageRequest;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    // If no API key, return fallback
    if (!OPENAI_API_KEY) {
      console.log(`[Image Service] No OPENAI_API_KEY - returning fallback for prompt: ${prompt}`);
      return res.json({
        url: FALLBACK_IMAGES.hero,
        source: "fallback",
        prompt,
      });
    }

    try {
      // Call DALL-E 3 API
      const response = await axios.post(
        "https://api.openai.com/v1/images/generations",
        {
          model: "dall-e-3",
          prompt,
          n: 1,
          size,
          quality: "standard",
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
          timeout: 30000,
        }
      );

      const imageUrl = response.data.data?.[0]?.url;

      if (!imageUrl) {
        throw new Error("No image URL in response");
      }

      return res.json({
        url: imageUrl,
        source: "dalle3",
        prompt,
      });
    } catch (apiError: any) {
      console.error("[DALL-E 3 Error]:", apiError.response?.data?.error || apiError.message);

      // Return fallback on API error
      return res.json({
        url: FALLBACK_IMAGES.hero,
        source: "fallback",
        prompt,
        error: apiError.message,
      });
    }
  } catch (error) {
    console.error("[Image Generation Error]:", error);
    res.status(500).json({ error: "Failed to generate image" });
  }
});

/**
 * GET /api/placeholder/:width/:height
 * Simple placeholder image generator
 */
router.get("/placeholder/:width/:height", (req: Request, res: Response) => {
  const { width, height } = req.params;
  const { text = "Placeholder" } = req.query;

  const w = Math.min(parseInt(width) || 800, 2000);
  const h = Math.min(parseInt(height) || 600, 2000);

  // Generate SVG placeholder
  const svg = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0f3460;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#grad)"/>
      <circle cx="${w / 2}" cy="${h / 2}" r="60" fill="#00f0ff" opacity="0.3"/>
      <circle cx="${w / 4}" cy="${h / 4}" r="40" fill="#00f0ff" opacity="0.2"/>
      <circle cx="${(w * 3) / 4}" cy="${(h * 3) / 4}" r="50" fill="#00f0ff" opacity="0.2"/>
      <text x="${w / 2}" y="${h / 2}" font-family="Arial, sans-serif" font-size="32" fill="#00f0ff" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
        ${text}
      </text>
      <text x="${w / 2}" y="${h / 2 + 50}" font-family="Arial, sans-serif" font-size="14" fill="#888" text-anchor="middle">
        LifeTrace+ GIS System
      </text>
    </svg>
  `;

  res.setHeader("Content-Type", "image/svg+xml");
  res.send(svg);
});

/**
 * GET /api/demo-images
 * Get a set of demo images with descriptions
 */
router.get("/demo-images", (_req: Request, res: Response) => {
  const demoImages = [
    {
      id: "hero",
      title: "LifeTrace+ GIS Hazard Detection System",
      description: "Advanced geospatial mapping system with AI-powered hazard detection for disaster response and rescue operations",
      prompt: "A futuristic GIS command center with holographic maps showing hazard zones, neon teal overlays detecting survivors, cyberpunk aesthetic, high tech disaster mapping interface",
      url: FALLBACK_IMAGES.hero,
    },
    {
      id: "simulation",
      title: "AI Hazard Detection Simulation",
      description: "Real-time simulation playground for detecting trapped humans and livestock using passive signals and TinyML inference",
      prompt: "3D visualization of AI hazard detection grid with glowing radar circles, thermal imaging overlay, detecting human and animal signatures, neon blue detection zones",
      url: FALLBACK_IMAGES.simulation,
    },
    {
      id: "map",
      title: "Interactive GIS Hazard Map",
      description: "Offline-capable mapping with cached tiles showing disaster zones, hazard classifications, and real-time tracking of rescue operations",
      prompt: "Satellite view of flooded rural area with GIS hazard layer overlays, neon teal zones marking danger areas, disaster mapping interface, real-time tracking dots",
      url: FALLBACK_IMAGES.map,
    },
    {
      id: "detection",
      title: "Survivor Detection Engine",
      description: "Passive detection using micro-vibrations, thermal signatures, and electromagnetic field anomalies for locating survivors in collapsed structures",
      prompt: "Thermal imaging of a disaster zone showing human heat signatures under rubble, thermal rescue visualization, rescue operations, neon overlay",
      url: FALLBACK_IMAGES.detection,
    },
    {
      id: "voice",
      title: "Multilingual AI Voice System",
      description: "Natural language voice synthesis in Hindi, Tamil, Telugu, Kannada, and Marathi for emergency guidance and hazard alerts",
      prompt: "Abstract visualization of sound waves, multilingual text floating in space, AI voice synthesis represented as glowing waves, communication technology",
      url: FALLBACK_IMAGES.voice,
    },
    {
      id: "mesh",
      title: "Mesh Network Communication",
      description: "P2P mesh networking for offline-first communication between rescue teams, drones, and command centers during network outages",
      prompt: "Network nodes connected with glowing lines showing mesh communication, rescue team coordination visualization, distributed network nodes, cyberpunk style",
      url: FALLBACK_IMAGES.mesh,
    },
  ];

  res.json(demoImages);
});

export default router;
