import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationError } from 'express-validator';

export function validate(req: Request, res: Response, next: NextFunction) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((e: ValidationError) => ({
    field: (e as any).path ?? 'unknown',
    message: e.msg as string,
  }));

  return res.status(400).json({ message: 'Validación fallida', errors });
}
