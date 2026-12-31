
import { NextFunction, Request, Response } from "express";
import { randomUUID } from "node:crypto";

export function requestId(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const id = randomUUID();

  res.setHeader("X-Request-ID", id);

  res.locals.requestId = id;

  next();
}
