export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

export default async function handler(req, res) {
  const { message, mode } = req.body;

  const API_KEY = process.env.GEMINI_API_KEY;

  let systemPrompt = "";

  if (mode === "case") {
    systemPrompt = `You are a consulting interviewer. Give a case step-by-step.`;
  }

  if (mode === "evaluate") {
    systemPrompt = `Evaluate the user's answer with structured feedback.`;
  }

  if (mode === "framework") {
    systemPrompt = `Explain consulting frameworks clearly.`;
  }

  if (mode === "guesstimate") {
    systemPrompt = `Guide guesstimate solving step-by-step.`;
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: systemPrompt + "\nUser: " + message }],
          },
        ],
      }),
    }
  );

  const data = await response.json();

  const reply =
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Error generating response.";

  res.status(200).json({ reply });
}