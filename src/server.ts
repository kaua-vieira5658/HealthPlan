import Fastify from "fastify";
import fastifyCors from "@fastify/cors";
import { planRoutes } from "./routes/plan";

const app = Fastify({
  logger: true,
});

app.register(fastifyCors);
app.register(planRoutes);

app
  .listen({ port: Number(process.env.PORT) || 3333, host: "0.0.0.0" })
  .then(() => console.log(`Server is running on port ${process.env.PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });

app.get("/test", (req, reply) => {
  reply.send({ hello: "world" });
});
