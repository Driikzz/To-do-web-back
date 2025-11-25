import { Router } from "express";
import SpaceController from "../controllers/space.controller";
import { requireAuth } from "../middlewares/auth.middleware";

const router = Router();

router.use(requireAuth);

router.get('/', (req, res, next) => SpaceController.getByUserId(req, res, next));
router.get('/:id', (req, res, next) => SpaceController.getById(req, res, next));
router.post('/', (req, res, next) => SpaceController.create(req, res, next));
router.put('/:id', (req, res, next) => SpaceController.update(req, res, next));
router.delete('/:id', (req, res, next) => SpaceController.deleteSpace(req, res, next));
router.post('/:id/addUser', (req, res, next) => SpaceController.addUserToSpace(req, res, next));
router.post('/:id/removeUser', (req, res, next) => SpaceController.removeUserFromSpace(req, res, next));

export default router;