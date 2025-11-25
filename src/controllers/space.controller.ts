import { NextFunction, Request, Response } from 'express';
import SpaceService from '../services/space.service';

class SpaceController {
  getByUserId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new Error('Authentification requise');
      }
      const spaces = await SpaceService.getByUserId(userId);
      res.status(200).json(spaces);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParam = req.params.id;
      if (typeof idParam !== 'string' || !idParam) {
        throw new Error("Identifiant d'espace non fourni");
      }
      const space = await SpaceService.getById(idParam);
      if (!space) {
        throw new Error('Espace introuvable');
      }
      res.status(200).json(space);
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new Error('Authentification requise');
      }
      const space = await SpaceService.create(req.body, userId);
      res.status(201).json(space);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParam = req.params.id;
      const userId = req.user?.id;

      if (typeof idParam !== 'string' || !idParam) {
        throw new Error("Identifiant d'espace non fourni");
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      const space = await SpaceService.update(idParam, userId, req.body);
      res.status(200).json(space);
    } catch (error) {
      next(error);
    }
  };

  deleteSpace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParam = req.params.id;
      const userId = req.user?.id;

      if (typeof idParam !== 'string' || !idParam) {
        throw new Error("Identifiant d'espace non fourni");
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      const result = await SpaceService.delete(idParam, userId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  addUserToSpace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParam = req.params.id;
      const userId = req.user?.id;
      const { userId: targetUserId } = req.body;

      if (typeof idParam !== 'string' || !idParam) {
        throw new Error("Identifiant d'espace non fourni");
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      if (typeof targetUserId !== 'string' || !targetUserId) {
        throw new Error('Identifiant utilisateur non fourni');
      }

      const space = await SpaceService.addUserToSpace(idParam, userId, targetUserId);
      res.status(200).json(space);
    } catch (error) {
      next(error);
    }
  };

  removeUserFromSpace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParam = req.params.id;
      const userId = req.user?.id;
      const { userId: targetUserId } = req.body;

      if (typeof idParam !== 'string' || !idParam) {
        throw new Error("Identifiant d'espace non fourni");
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      if (typeof targetUserId !== 'string' || !targetUserId) {
        throw new Error('Identifiant utilisateur non fourni');
      }

      const space = await SpaceService.removeUserFromSpace(idParam, userId, targetUserId);
      res.status(200).json(space);
    } catch (error) {
      next(error);
    }
  };
}

export default new SpaceController();
