import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { User } from "../models/User";
import { Config } from "../config";

declare global {
  namespace Express {
    interface Request {
      userId: string;
      username: string;
    }
  }
}
export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ error: "Access token required" });
    return;
  }

  try {
    const decoded = jwt.verify(token, Config.JWT_SECRET);

    const userId =
      typeof decoded === "object" && "userId" in decoded
        ? (decoded as any).userId
        : undefined;

    if (!userId) {
      res.status(401).json({ error: "Invalid token payload" });
      return;
    }

    const user = await User.findByPk(userId);

    if (!user) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }

    req.userId = String(user.id);
    req.username = String(user.username);
    next();
  } catch (error) {
    res.status(403).json({ error: "Invalid or expired token" });
  }
};
