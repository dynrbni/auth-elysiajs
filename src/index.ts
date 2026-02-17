import { Elysia } from "elysia";
import userRoutes from "./routes/user";
import "dotenv/config";

const app = new Elysia().get("/", () => "Hello Elysia").listen(process.env.PORT || 3000);

app.group('/api', (app) => app.use(userRoutes))

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
