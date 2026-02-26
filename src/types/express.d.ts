import { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: { userId: string; roles: string[] } & JwtPayload;
    }
  }
}

// For Express 5
declare module "express-serve-static-core" {
  interface Request {
    user?: { userId: string; roles: string[] } & JwtPayload;
  }
}
