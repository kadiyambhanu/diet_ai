import type { Request, Response, NextFunction } from "express";
import passport from "passport";

export interface AuthRequest extends Request {
  userId?: string;
  user?: Express.User;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  passport.authenticate("jwt", { session: false }, (err: Error, user: Express.User | false) => {
    if (err || !user) {
      res.status(401).json({ success: false, error: "Unauthorized" });
      return;
    }
    req.user = user;
    req.userId = (user as { _id: { toString: () => string } })._id.toString();
    next();
  })(req, res, next);
}
