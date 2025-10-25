import { Request, Response, NextFunction } from 'express';

// Cambié 'any' a 'Error' para tipado más estricto, y agregué stack trace
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  // Log detallado: stack trace para debug (no lo envíes al cliente en prod)
  console.error('Error details:', err.message);
  console.error('Stack trace:', err.stack);

  // Respuesta genérica (puedes agregar más lógica aquí, ej: if (err.name === 'SequelizeUniqueConstraintError') { ... })
  res.status(500).json({ 
    message: 'Error inesperado en el servidor'  // Cambié a español para tu proyecto
  });
}