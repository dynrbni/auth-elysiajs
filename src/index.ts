import { Elysia } from "elysia";
import { jwt } from "@elysiajs/jwt";
import userRoutes from "./routes/user";
import "dotenv/config";

const app = new Elysia()
.use(jwt({
  name: "jwt",
  secret: process.env.JWT_SECRET || "default-secret-key",
  exp: "1d",
}))

.get("/", () => "Hello Elysia")
.group('/api', (app) => {
    return app.use(userRoutes);
})
.listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
