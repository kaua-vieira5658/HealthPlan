import { GoogleGenAI } from "@google/genai";
import {
  buildSystemPrompt,
  buildUserPrompt,
  buildDocsSystemPrompt,
} from "./prompt";
import type { DietPlanRequest } from "../types";
import * as fs from "fs";

const ai = new GoogleGenAI({});

// Função específica para gerar o plano de dieta
export async function* generateDietPlan(input: DietPlanRequest) {
  const guidelines = fs.readFileSync("knowledge/guidelines.md", "utf-8");

  const response = await ai.models.generateContentStream({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: buildSystemPrompt(),
      temperature: 0.6,
    },
    contents: buildUserPrompt(input),
  });

  for await (const chunk of response) {
    if (chunk.text) {
      for (const char of chunk.text) {
        yield char;
        await new Promise((r) => setTimeout(r, 10));
      }
    }
  }
}
