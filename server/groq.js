import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateSimulation(input) {
  const prompt = `You are a logical simulation engine.

Given a scenario: "What if ${input} didn't exist?"

Return a realistic cause-and-effect timeline.

Respond ONLY in JSON format:

{
  "title": "",
  "steps": [
    {
      "time": "Day 1",
      "event": "",
      "impact": ""
    },
    {
      "time": "Week 1",
      "event": "",
      "impact": ""
    },
    {
      "time": "Month 1",
      "event": "",
      "impact": ""
    },
    {
      "time": "Month 6",
      "event": "",
      "impact": ""
    },
    {
      "time": "Year 1",
      "event": "",
      "impact": ""
    },
    {
      "time": "Year 5",
      "event": "",
      "impact": ""
    },
    {
      "time": "Year 10+",
      "event": "",
      "impact": ""
    }
  ]
}

Keep responses concise and logical. Return only valid JSON, no markdown, no extra text.`;

  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
    max_tokens: 1500,
    response_format: { type: "json_object" },
  });

  const content = chatCompletion.choices[0]?.message?.content;
  if (!content) throw new Error("Empty response from Groq");

  return JSON.parse(content);
}
