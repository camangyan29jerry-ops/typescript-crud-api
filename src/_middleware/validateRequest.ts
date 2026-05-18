import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

// Returns an Express middleware that validates req.body against the given schema
export function validateRequest(schema: Joi.ObjectSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const message = error.details.map((d) => d.message).join(', ');
      res.status(400).json({ message });
      return;
    }
    next();
  };
}
