import { Router } from "express";
import SpaceController from "../controllers/space.controller";

const router = Router();
router.get('/', (req, res, next) => SpaceController.getByUserId(req, res, next));
router.get('/:id', (req, res, next) => SpaceController.getById(req, res, next));
router.post('/', (req, res, next) => SpaceController.create(req, res, next));
router.put('/:id', (req, res, next) => SpaceController.update(req, res, next));
router.delete('/:id', (req, res, next) => SpaceController.deleteSpace(req, res, next));
export default router;