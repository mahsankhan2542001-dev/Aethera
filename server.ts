import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Safe lazy initialization of the Gemini Client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY_FOR_LINT_COMPATIBILITY",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // REST API: Secure proxy for physical dimension preset calculations
  app.post("/api/generate-preset", async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate a custom physical simulation preset for particles based on this prompt: "${prompt}". 
Translate the prompt's structural and visual feelings into detailed mathematical simulation dynamics.
Respond in a strict JSON format matching this schema:
{
  "name": "Short descriptive name for the preset (max 3 words)",
  "vibe": "A beautifully written 2-sentence poetic description of this generated universe, explaining how the particle physics represents '${prompt}' visually",
  "speed": "A floating point number from 0.1 to 3.0 (default is 1.0)",
  "gravity": "A floating point number from -1.0 to 1.0 (0 means no gravity, positive pulls downwards, negative repels upwards)",
  "connectionRadius": "An integer from 35 to 190 (defining how close nodes must be to connect strands)",
  "particleCount": "An integer from 45 to 190 (defining density)",
  "colorMode": "One of: ['neon-cyan', 'sunset-orange', 'forest-green', 'nebula-purple', 'cyber-matrix', 'lava-glow', 'aurora-borealis', 'gold-sand']",
  "behavior": "One of: ['constellation', 'vortex', 'flow-field', 'gravity-hub']",
  "pulseRate": "A floating point number from 0.0 to 2.0 (how fast breathing expands/shrinks sizes)"
}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              vibe: { type: Type.STRING },
              speed: { type: Type.NUMBER },
              gravity: { type: Type.NUMBER },
              connectionRadius: { type: Type.INTEGER },
              particleCount: { type: Type.INTEGER },
              colorMode: { type: Type.STRING },
              behavior: { type: Type.STRING },
              pulseRate: { type: Type.NUMBER }
            },
            required: ["name", "vibe", "speed", "gravity", "connectionRadius", "particleCount", "colorMode", "behavior", "pulseRate"]
          }
        }
      });

      const text = response.text?.trim() || "{}";
      const presetData = JSON.parse(text);
      res.json(presetData);
    } catch (error: any) {
      console.error("Gemini Dimension Generation Error:", error);
      res.status(500).json({ error: error.message || "Failed to calculate simulation parameters." });
    }
  });

  // Load Vite as middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully online on port ${PORT}`);
  });
}

startServer();
