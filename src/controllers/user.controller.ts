import { NextFunction, Request, Response } from "express";
import userService from "../services/user.service";

class UserController {
    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = req.user?.id;
            if (!userId) {
                throw new Error("Authentification requise");
            }
            const user = await userService.getPublicById(userId);
            if (!user) {
                throw new Error("Utilisateur non trouvé");
            }
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    getUserByEmail = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const email = req.params.email;
            if (!email) {
                throw new Error("Email non fourni");
            }
            const user = await userService.findByEmail(email);
            res.status(200).json(user ? userService.toPublic(user) : null);
        } catch (error) {
            next(error);
        }
    }

    search = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const query = (req.query.q as string) ?? '';
            const results = await userService.searchUsers(query);
            res.status(200).json(results);
        } catch (error) {
            next(error);
        }
    }
}

export default new UserController();