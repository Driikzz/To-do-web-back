import { Request, Response, NextFunction } from 'express';

const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const message = error instanceof Error ? error.message : 'Erreur interne';

  // Déterminer le code de statut selon le message
  let status = 500;

  if (message.includes('Authentification requise') || message.includes('Token') || message.includes('Non autorisé')) {
    status = 401;
  } else if (message.includes('administrateur') || message.includes('permissions') || message.includes('Interdit')) {
    status = 403;
  } else if (message.includes('introuvable') || message.includes('Non trouvé')) {
    status = 404;
  } else if (message.includes('requis') || message.includes('invalide') || message.includes('déjà')) {
    status = 400;
  }

  res.status(status).json({ message });
};

export default errorHandler;
