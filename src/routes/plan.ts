import type { FastifyInstance } from "fastify";
import { generateDietPlan } from "../services/gemini";
import { DietPlanRequestSchema } from "../types";

export async function planRoutes(app: FastifyInstance) {
  app.post("/plan", async (req, reply) => {
    reply.raw.setHeader("Access-Control-Allow-Origin", "*");
    reply.raw.setHeader("Content-Type", "text/plain; charset=utf-8");

    reply.raw.setHeader("Content-Type", "text/event-stream");
    reply.raw.setHeader("Cache-Control", "no-cache");
    reply.raw.setHeader("Connection", "keep-alive");

    try {
      const parse = DietPlanRequestSchema.safeParse(req.body);
      if (!parse.success) {
        reply.raw.write(
          `event: error\ndata: ${JSON.stringify(parse.error.format())}\n\n`
        );
        return reply.raw.end();
      }
      for await (const delta of generateDietPlan(parse.data)) {
        reply.raw.write(delta);
      }

      reply.raw.end();
    } catch (error: any) {
      console.log(error);
      req.log.error(error);
      reply.raw.write(`event: error \n ${JSON.stringify(error.message)}`);
      reply.raw.end();
    }

    return reply;
  });
}
