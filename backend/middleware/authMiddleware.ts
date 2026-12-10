import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

const { JWT_SECRET } = process.env;

interface AuthUser {
  id: string;
  username: string;
  role: "admin" | "customer";
}

export function authenticateUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).send({ message: "Authentication required" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const user = jwt.verify(token, JWT_SECRET!) as AuthUser;
    res.locals.user = user;
  } catch {
    return res.status(401).send({ message: "Invalid or expired token" });
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (res.locals.user?.role !== "admin") {
    return res.status(403).send({ message: "Admin access required" });
  }
  next();
}
