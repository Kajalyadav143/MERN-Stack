import express from "express";
import Groq from "groq-sdk";
import * as dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
console.log("API key loaded:", !!process.env.GROQ_API_KEY);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index");
});

//Route:Generate app idea
app.post("/generate", async (req, res) => {
  try {
    //Extract the custom prompt from the request body
    const { customPrompt } = req.body;
    //Validations
    if (!customPrompt || !customPrompt.trim()) {
      //return 400
      return res.status(400).json({
        success: false,
        error: "Please provide a prompt",
      });
    }
    //Build the complete prompt by adding structure instructions
    const prompt = `${customPrompt}
    Please provide a comprehensive app idea with following details
    1. App Name (creative and catchy)
    2. One-line Description
    3. Target Audience
    4. Core Features (list 3-5 key features)
    5. Unique Value Proposition
    6.Monetization Strategy
    7.Technology  Stack Suggestions

    Format the response in a clear, structure way`;
    //Call gROKAPI to generate the app idea
    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content:
            "You are a creative product manager and entrepreneur who generates innovative, practical, and unique app ideas. Your ideas are well thought out and consider market viability. Always provide a detailed, structured response.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.9,
      max_tokens: 1000,
    });
    const idea = response.choices[0].message.content;
    res.json({
      success: true,
      idea,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});
app.listen(PORT, () => {
  console.log(`App idea generator is running at http://localhost:${PORT}`);
});
