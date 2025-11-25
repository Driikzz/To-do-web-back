import { ISpace } from "../models/space.model";
import SpaceRepository from "../repositories/space.repository";

class SpaceService {
    getByUserId = async (userId: string) => {
        try {
            const spaces = await SpaceRepository.getByUserId(userId);
            return spaces;
        } catch (error) {
            throw new Error("Erreur lors de la récupération des espaces");
        }
    }

    getById = async (id: string) => {
        try {
            const space = await SpaceRepository.getById(id);
            return space;
        } catch (error) {
            throw new Error("Erreur lors de la récupération de l'espace");
        }
    }

    create = async (space: ISpace) => {
        try {
            const newSpace = await SpaceRepository.create(space);
            return newSpace;
        } catch (error) {
            throw new Error("Erreur lors de la création de l'espace");
        }
    }

    update = async (id: string, space: ISpace) => {
        try {
            const updatedSpace = await SpaceRepository.update(id, space);
            return updatedSpace;
        } catch (error) {    
            throw new Error("Erreur lors de la mise à jour de l'espace");
        }
    }

    delete = async (id: string) => {
        try {
            const deletedSpace = await SpaceRepository.delete(id);
            return deletedSpace;
        } catch (error) {
            throw new Error("Erreur lors de la suppression de l'espace");
        }
    }
}
export default new SpaceService();                      