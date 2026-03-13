import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// Create OpenAI client but point it to the Gemini endpoint
const gemini = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export async function askAI(question) {
  try {
    const response = await gemini.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: question },
      ],
      /* optional:
      extra_body: {
        google: { thinking_config: { thinking_budget: "low" }
      }
      */
    });

    return response.choices?.[0]?.message?.content || "AI couldn't respond.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI couldn't respond due to API error.";
  }
}
