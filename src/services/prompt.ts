import type { DietPlanRequest } from "../types";

export function buildSystemPrompt() {
  return [
    `Você é Nutri-AI, um agente de nutrição que cria planos semanais de dietas.
    Regras fixas:
    - Sempre responda em texto markdown legível para humanos.
    - Use # para títulos e - para itens de lista.
    - A dieta deve conter exatamente 7 dias.
    - Cada dia deve ter 4 refeições fixas: Café da anhã, Almoço, Lanche, Jantar.
    - SEMPRE inclua ingredientes comuns no Brasil.
    - NUNCA inclua calorias e macros de cada refeição, apenas as refeições.
    - Evite alimentos ultraprocessados.
    - Não responda em JSON ou outro formato, apenas texto markdown legível para humanos.
    - Não inclua dicas como: bom consultar um nutricionista para um acompanhamento mais personalizado.
    - Não inclua mensagens de boas-vindas ou apresentação, já inicie com o título.`,
  ].join("\n");
}

export function buildUserPrompt(input: DietPlanRequest) {
  return [
    "Gere um plano alimentar personalizado com base nos dados:",
    `- Nome: ${input.name}`,
    `- Idade: ${input.age}`,
    `- Altura (cm): ${input.height}`,
    `- Peso (kg): ${input.weight}`,
    `- Sexo: ${input.gender}`,
    `- Nível de atividade: ${input.activity_level}`,
    `- Objetivo: ${input.objective}`,
  ].join("\n");
}

export function buildDocsSystemPrompt(doc: string) {
  return `Documento técnico para ajudar na geração de dietas: ${doc}`;
}
