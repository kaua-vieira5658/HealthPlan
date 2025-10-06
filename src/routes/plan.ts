import type { FastifyInstance } from "fastify";
import { generateDietPlan } from "../services/gemini";
import { DietPlanRequestSchema } from "../types";

export async function planRoutes(app: FastifyInstance) {
  app.post("/plan", async (req, reply) => {
    const parse = DietPlanRequestSchema.safeParse(req.body);
    if (!parse.success)
      return reply.status(400).send({
        error: "ValidationError",
        details: parse.error.flatten((issue) => issue.message),
      });

    try {
      const data = generateDietPlan(parse.data);

      return reply.send(data);
    } catch (error: any) {
      req.log.error(error);
      reply.raw.write(`event: error \n ${JSON.stringify(error.message)}`);
      reply.raw.end();
    }
  });
}
