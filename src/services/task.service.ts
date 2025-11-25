import { Types } from 'mongoose';
import { ITask } from '../models/task.model';
import TaskRepository from '../repositories/task.repository';
import SpaceRepository from '../repositories/space.repository';

class TaskService {
  async getAllBySpace(spaceId: string, userId: string) {
    try {
      // Vérifier que l'utilisateur a accès à l'espace
      const space = await SpaceRepository.getById(spaceId);
      if (!space) {
        throw new Error('Espace introuvable');
      }

      const isInSpace =
        space.usersList.some((id) => id.toString() === userId) ||
        space.adminList.some((id) => id.toString() === userId);

      if (!isInSpace) {
        throw new Error('Vous n\'avez pas accès à cet espace');
      }

      const tasks = await TaskRepository.findAllBySpace(spaceId);
      return tasks.map((task) => this.toPublic(task));
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la récupération des tâches");
    }
  }

  async getMyTasks(spaceId: string, userId: string) {
    try {
      // Vérifier que l'utilisateur a accès à l'espace
      const space = await SpaceRepository.getById(spaceId);
      if (!space) {
        throw new Error('Espace introuvable');
      }

      const isInSpace =
        space.usersList.some((id) => id.toString() === userId) ||
        space.adminList.some((id) => id.toString() === userId);

      if (!isInSpace) {
        throw new Error('Vous n\'avez pas accès à cet espace');
      }

      const tasks = await TaskRepository.findMyTasks(spaceId, userId);
      return tasks.map((task) => this.toPublic(task));
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la récupération de vos tâches");
    }
  }

  async getById(taskId: string, userId: string) {
    try {
      const task = await TaskRepository.findById(taskId);
      if (!task) {
        throw new Error('Tâche introuvable');
      }

      // Vérifier que l'utilisateur a accès à l'espace de la tâche
      const space = await SpaceRepository.getById(task.spaceId.toString());
      if (!space) {
        throw new Error('Espace introuvable');
      }

      const isInSpace =
        space.usersList.some((id) => id.toString() === userId) ||
        space.adminList.some((id) => id.toString() === userId);

      if (!isInSpace) {
        throw new Error('Vous n\'avez pas accès à cette tâche');
      }

      return this.toPublic(task);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la récupération de la tâche");
    }
  }

  async create(spaceId: string, userId: string, taskData: Partial<ITask>) {
    try {
      // Vérifier que l'utilisateur a accès à l'espace
      const space = await SpaceRepository.getById(spaceId);
      if (!space) {
        throw new Error('Espace introuvable');
      }

      const userObjectId = new Types.ObjectId(userId);
      const isInSpace =
        space.usersList.some((id) => id.toString() === userId) ||
        space.adminList.some((id) => id.toString() === userId);

      if (!isInSpace) {
        throw new Error('Vous n\'avez pas accès à cet espace');
      }

      const task = await TaskRepository.create({
        ...taskData,
        spaceId: new Types.ObjectId(spaceId) as any,
        createdBy: userObjectId as any,
        defaultAdmin: userObjectId as any,
        adminList: [userObjectId as any],
        items: taskData.items || [],
      });

      return this.toPublic(task);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la création de la tâche");
    }
  }

  async update(taskId: string, userId: string, updates: Partial<ITask>) {
    try {
      const task = await TaskRepository.findById(taskId);
      if (!task) {
        throw new Error('Tâche introuvable');
      }

      const userObjectId = new Types.ObjectId(userId);
      const isAdmin = task.adminList.some((id) => id.toString() === userId);
      const isCreator = task.createdBy.toString() === userId;

      if (!isAdmin && !isCreator) {
        throw new Error('Vous n\'avez pas les permissions pour modifier cette tâche');
      }

      const updatedTask = await TaskRepository.update(taskId, updates);
      if (!updatedTask) {
        throw new Error('Tâche introuvable');
      }

      return this.toPublic(updatedTask);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la mise à jour de la tâche");
    }
  }

  async delete(taskId: string, userId: string) {
    try {
      const task = await TaskRepository.findById(taskId);
      if (!task) {
        throw new Error('Tâche introuvable');
      }

      const userObjectId = new Types.ObjectId(userId);
      const isAdmin = task.adminList.some((id) => id.toString() === userId);
      const isCreator = task.createdBy.toString() === userId;

      if (!isAdmin && !isCreator) {
        throw new Error('Vous n\'avez pas les permissions pour supprimer cette tâche');
      }

      await TaskRepository.delete(taskId);
      return { message: 'Tâche supprimée avec succès' };
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la suppression de la tâche");
    }
  }

  private toPublic(task: ITask) {
    return {
      id: task._id.toString(),
      name: task.name,
      description: task.description,
      color: task.color,
      status: task.status,
      dueDate: task.dueDate,
      assignedTo: task.assignedTo?.toString(),
      createdBy: task.createdBy.toString(),
      defaultAdmin: task.defaultAdmin.toString(),
      adminList: task.adminList.map((id) => id.toString()),
      spaceId: task.spaceId.toString(),
      items: task.items || [],
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }
}

export default new TaskService();

