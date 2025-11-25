import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware";
import userController from "../controllers/user.controller";

const router = Router();

router.use(requireAuth);

router.get('/', (req, res, next) => userController.getById(req, res, next));
router.get('/search', (req, res, next) => userController.search(req, res, next));
router.get('/:email', (req, res, next) => userController.getUserByEmail(req, res, next));

export default router;
