import type { JWT } from "@elysiajs/jwt";
import "elysia";

declare module "elysia" {
  interface Context {
    jwt: JWT;
  }
}
