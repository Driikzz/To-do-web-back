import { NextFunction, Request, Response } from "express";
import SpaceService from "../services/space.service";

class SpaceController {
    getByUserId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userIdParam = req.params.userId;
            if (typeof userIdParam !== "string" || !userIdParam) {
                throw new Error("Identifiant utilisateur non fourni");
            }
            const spaces = await SpaceService.getByUserId(userIdParam);
            res.status(200).json(spaces);
        } catch (error) {
            next(error);
        }
    }

    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const idParam = req.params.id;
            if (typeof idParam !== "string" || !idParam) {
                throw new Error("Identifiant d'espace non fourni");
            }
            const space = await SpaceService.getById(idParam);
            res.status(200).json(space);
        } catch (error) {
            next(error);
        }
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const space = await SpaceService.create(req.body);
            res.status(201).json(space);
        } catch (error) {
            next(error);
        }
    }

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const idParam = req.params.id;
            if (typeof idParam !== "string" || !idParam) {
                throw new Error("Identifiant d'espace non fourni");
            }
            const space = await SpaceService.update(idParam, req.body);
            res.status(200).json(space);
        } catch (error) {
            next(error);
        }
    }

    deleteSpace = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const idParam = req.params.id;
            if (typeof idParam !== "string" || !idParam) {
                throw new Error("Identifiant d'espace non fourni");
            }
            const space = await SpaceService.delete(idParam);
            res.status(200).json(space);
        } catch (error) {
            next(error);
        }
    }
}

export default new SpaceController();