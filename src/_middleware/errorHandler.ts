import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status =
    err.message === 'User not found' ? 404 :
    err.message.includes('already') ? 409 :
    400;

  res.status(status).json({ message: err.message });
}
