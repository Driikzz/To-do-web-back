import { Request, Response, NextFunction } from 'express';

const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = 500;
  const message = error instanceof Error ? error.message : 'Erreur interne';

  res.status(status).json({ message });
};

export default errorHandler;

