import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

export async function test() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "me conte a breve historia de Pedro, o apostolo",
  });
  console.log(response.text);
}
