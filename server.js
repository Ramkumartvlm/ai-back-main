import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors()); // so React can talk to backend

app.post("/api/chat", async (req, res) => {
  try {
    const { productIdea, template } = req.body;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: `Write a clean and responsive landing page for a ${productIdea} using ${template} template.
             The page should include:
            -A bold heading
            -A short subheading
            -Three features with icons
            -A section for testimonials
            -A call to action button
            Use plain HTML and Tailwind CSS. Return ONLY valid HTML.`,
          },
        ],
      },
      {
        headers: {
          Authorization :`Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:5173",  // your frontend URL
            "X-Title": "My AI App" 
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
