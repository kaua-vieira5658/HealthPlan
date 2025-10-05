import type { FastifyInstance } from "fastify";
import { test } from "../services/gemini";

export async function planRoutes(app: FastifyInstance) {
  app.post("/plan", async (req, reply) => {
    return reply.send("Rota de plano de dieta");
  });
}
