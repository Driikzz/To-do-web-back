import { Types } from 'mongoose';
import { ISpace } from '../models/space.model';
import SpaceRepository from '../repositories/space.repository';

class SpaceService {
  private toPublic(space: ISpace | null) {
    if (!space) return null;
    const doc = space as any;
    return {
      id: doc._id ? doc._id.toString() : doc.id,
      name: space.name,
      description: space.description,
      maxUsers: space.maxUsers,
      adminList: space.adminList.map((id) => id.toString()),
      usersList: space.usersList.map((id) => id.toString()),
      createdAt: space.createdAt,
      updatedAt: space.updatedAt,
    };
  }

  getByUserId = async (userId: string) => {
    try {
      const spaces = await SpaceRepository.getByUserId(userId);
      return spaces.map((space) => this.toPublic(space)).filter((s) => s !== null);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la récupération des espaces");
    }
  };

  getById = async (id: string) => {
    try {
      const space = await SpaceRepository.getById(id);
      return this.toPublic(space);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la récupération de l'espace");
    }
  };

  create = async (space: ISpace, userId: string) => {
    try {
      if (!Types.ObjectId.isValid(userId)) {
        throw new Error('Identifiant utilisateur invalide');
      }
      const ownerId = new Types.ObjectId(userId);
      const payload = {
        ...space,
        adminList: [...(space.adminList ?? []), ownerId],
        usersList: [...(space.usersList ?? []), ownerId],
      } as ISpace;
      const newSpace = await SpaceRepository.create(payload);
      return this.toPublic(newSpace);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la création de l'espace");
    }
  };

  update = async (id: string, userId: string, space: Partial<ISpace>) => {
    try {
      const existingSpace = await SpaceRepository.getById(id);
      if (!existingSpace) {
        throw new Error('Espace introuvable');
      }

      const isAdmin = existingSpace.adminList.some((adminId) => adminId.toString() === userId);
      if (!isAdmin) {
        throw new Error('Vous n\'êtes pas administrateur de cet espace');
      }

      const updatedSpace = await SpaceRepository.update(id, space as ISpace);
      return this.toPublic(updatedSpace);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la mise à jour de l'espace");
    }
  };

  delete = async (id: string, userId: string) => {
    try {
      const existingSpace = await SpaceRepository.getById(id);
      if (!existingSpace) {
        throw new Error('Espace introuvable');
      }

      const isAdmin = existingSpace.adminList.some((adminId) => adminId.toString() === userId);
      if (!isAdmin) {
        throw new Error('Vous n\'êtes pas administrateur de cet espace');
      }

      await SpaceRepository.delete(id);
      return { message: 'Espace supprimé avec succès' };
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la suppression de l'espace");
    }
  };

  addUserToSpace = async (id: string, userId: string, targetUserId: string) => {
    try {
      const existingSpace = await SpaceRepository.getById(id);
      if (!existingSpace) {
        throw new Error('Espace introuvable');
      }

      const isAdmin = existingSpace.adminList.some((adminId) => adminId.toString() === userId);
      if (!isAdmin) {
        throw new Error('Vous n\'êtes pas administrateur de cet espace');
      }

      if (!Types.ObjectId.isValid(targetUserId)) {
        throw new Error('Identifiant utilisateur invalide');
      }

      const targetUserObjectId = new Types.ObjectId(targetUserId);
      const isAlreadyInSpace =
        existingSpace.usersList.some((uid) => uid.toString() === targetUserId) ||
        existingSpace.adminList.some((uid) => uid.toString() === targetUserId);

      if (isAlreadyInSpace) {
        throw new Error('L\'utilisateur est déjà dans cet espace');
      }

      if (existingSpace.usersList.length >= existingSpace.maxUsers) {
        throw new Error('Limite de utilisateurs atteinte');
      }

      const updatedSpace = await SpaceRepository.addUserToSpace(id, targetUserObjectId);
      return this.toPublic(updatedSpace);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de l'ajout d'un utilisateur à l'espace");
    }
  };

  removeUserFromSpace = async (id: string, userId: string, targetUserId: string) => {
    try {
      const existingSpace = await SpaceRepository.getById(id);
      if (!existingSpace) {
        throw new Error('Espace introuvable');
      }

      const isAdmin = existingSpace.adminList.some((adminId) => adminId.toString() === userId);
      if (!isAdmin) {
        throw new Error('Vous n\'êtes pas administrateur de cet espace');
      }

      if (!Types.ObjectId.isValid(targetUserId)) {
        throw new Error('Identifiant utilisateur invalide');
      }

      const targetUserObjectId = new Types.ObjectId(targetUserId);
      const isInSpace =
        existingSpace.usersList.some((uid) => uid.toString() === targetUserId) ||
        existingSpace.adminList.some((uid) => uid.toString() === targetUserId);

      if (!isInSpace) {
        throw new Error('L\'utilisateur n\'est pas dans cet espace');
      }

      const updatedSpace = await SpaceRepository.removeUserFromSpace(id, targetUserObjectId);
      return this.toPublic(updatedSpace);
    } catch (error) {
      throw error instanceof Error ? error : new Error("Erreur lors de la suppression d'un utilisateur de l'espace");
    }
  };
}

export default new SpaceService();
