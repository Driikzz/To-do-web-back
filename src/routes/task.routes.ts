import { Router } from 'express';
import TaskController from '../controllers/task.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth);

router.get('/space/:spaceId', (req, res, next) => TaskController.getAllBySpace(req, res, next));
router.get('/space/:spaceId/my-tasks', (req, res, next) => TaskController.getMyTasks(req, res, next));
router.post('/space/:spaceId', (req, res, next) => TaskController.create(req, res, next));
router.put('/:taskId', (req, res, next) => TaskController.update(req, res, next));
router.delete('/:taskId', (req, res, next) => TaskController.delete(req, res, next));

export default router;

