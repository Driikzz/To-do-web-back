import { NextFunction, Request, Response } from 'express';
import TaskService from '../services/task.service';

class TaskController {
  getAllBySpace = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const spaceId = req.params.spaceId;
      const userId = req.user?.id;

      if (!spaceId || typeof spaceId !== 'string') {
        throw new Error('Identifiant d\'espace non fourni');
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      const tasks = await TaskService.getAllBySpace(spaceId, userId);
      res.status(200).json(tasks);
    } catch (error) {
      next(error);
    }
  };

  getMyTasks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const spaceId = req.params.spaceId;
      const userId = req.user?.id;

      if (!spaceId || typeof spaceId !== 'string') {
        throw new Error('Identifiant d\'espace non fourni');
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      const tasks = await TaskService.getMyTasks(spaceId, userId);
      res.status(200).json(tasks);
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const spaceId = req.params.spaceId;
      const userId = req.user?.id;

      if (!spaceId || typeof spaceId !== 'string') {
        throw new Error('Identifiant d\'espace non fourni');
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      if (!req.body.name) {
        throw new Error('Le nom est requis');
      }

      const taskData: any = {
        name: req.body.name,
        description: req.body.description,
        color: req.body.color || '#A8E6CF',
        status: req.body.status || 'todo',
        assignedTo: req.body.assignedTo,
        items: req.body.items || [],
      };

      if (req.body.dueDate) {
        taskData.dueDate = new Date(req.body.dueDate);
      }

      const task = await TaskService.create(spaceId, userId, taskData);

      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const taskId = req.params.taskId;
      const userId = req.user?.id;

      if (!taskId || typeof taskId !== 'string') {
        throw new Error('Identifiant de tâche non fourni');
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      const updates: any = {};
      if (req.body.name !== undefined) updates.name = req.body.name;
      if (req.body.description !== undefined) updates.description = req.body.description;
      if (req.body.color !== undefined) updates.color = req.body.color;
      if (req.body.status !== undefined) updates.status = req.body.status;
      if (req.body.dueDate !== undefined) updates.dueDate = req.body.dueDate ? new Date(req.body.dueDate) : null;
      if (req.body.assignedTo !== undefined) updates.assignedTo = req.body.assignedTo;
      if (req.body.items !== undefined) updates.items = req.body.items;

      const task = await TaskService.update(taskId, userId, updates);
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const taskId = req.params.taskId;
      const userId = req.user?.id;

      if (!taskId || typeof taskId !== 'string') {
        throw new Error('Identifiant de tâche non fourni');
      }

      if (!userId) {
        throw new Error('Authentification requise');
      }

      const result = await TaskService.delete(taskId, userId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

export default new TaskController();

