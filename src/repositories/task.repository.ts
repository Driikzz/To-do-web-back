import { Types } from 'mongoose';
import TaskModel, { ITask } from '../models/task.model';

class TaskRepository {
  async findAllBySpace(spaceId: string) {
    try {
      if (!Types.ObjectId.isValid(spaceId)) {
        throw new Error('Identifiant d\'espace invalide');
      }
      return TaskModel.find({ spaceId: new Types.ObjectId(spaceId) } as any);
    } catch (error) {
      throw new Error("Erreur lors de la récupération des tâches de l'espace");
    }
  }

  async findMyTasks(spaceId: string, userId: string) {
    try {
      if (!Types.ObjectId.isValid(spaceId) || !Types.ObjectId.isValid(userId)) {
        throw new Error('Identifiant invalide');
      }
      return TaskModel.find({
        spaceId: new Types.ObjectId(spaceId),
        assignedTo: new Types.ObjectId(userId),
      } as any);
    } catch (error) {
      throw new Error("Erreur lors de la récupération des tâches de l'utilisateur");
    }
  }

  async findById(taskId: string) {
    try {
      if (!Types.ObjectId.isValid(taskId)) {
        throw new Error('Identifiant de tâche invalide');
      }
      return TaskModel.findById(taskId);
    } catch (error) {
      throw new Error("Erreur lors de la récupération de la tâche");
    }
  }

  async create(task: Partial<ITask>) {
    try {
      return TaskModel.create(task);
    } catch (error) {
      throw new Error("Erreur lors de la création de la tâche");
    }
  }

  async update(taskId: string, updates: Partial<ITask>) {
    try {
      if (!Types.ObjectId.isValid(taskId)) {
        throw new Error('Identifiant de tâche invalide');
      }
      return TaskModel.findByIdAndUpdate(taskId, updates, { new: true });
    } catch (error) {
      throw new Error("Erreur lors de la mise à jour de la tâche");
    }
  }

  async delete(taskId: string) {
    try {
      if (!Types.ObjectId.isValid(taskId)) {
        throw new Error('Identifiant de tâche invalide');
      }
      return TaskModel.findByIdAndDelete(taskId);
    } catch (error) {
      throw new Error("Erreur lors de la suppression de la tâche");
    }
  }
}

export default new TaskRepository();

