import { Request, Response, NextFunction } from 'express';

export function requireRole(roleName: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const roles: string[] = (req as any).user?.roles ?? [];
    if (!roles.includes(roleName)) {
      return res.status(403).json({ message: 'Requiere rol ' + roleName });
    }
    next();
  };
}
