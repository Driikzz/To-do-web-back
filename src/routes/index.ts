import { Router } from 'express';
import authRoutes from './auth.routes';
import spaceRoutes from './space.routes';
import userRoutes from './user.route';
import taskRoutes from './task.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/spaces', spaceRoutes);
router.use('/users', userRoutes);
router.use('/tasks', taskRoutes);

export default router;

