import { Types } from "mongoose";
import SpaceModel, { ISpace } from "../models/space.model";

class SpaceRepository {
    getByUserId = async (userId: string) => {
        try {
            if (!Types.ObjectId.isValid(userId)) {
                throw new Error("Identifiant utilisateur invalide");
            }
            const userObjectId = new Types.ObjectId(userId);
            return SpaceModel.find({ usersList: { $in: [userObjectId] } } as any);
        } catch (error) {
            throw new Error("Erreur lors de la récupération des espaces");
        }
    }

    getById = async (id: string) => {
        try {
            const space = await SpaceModel.findById(id);
            return space;
        } catch (error) {
            throw new Error("Erreur lors de la récupération de l'espace");
        }
    }

    create = async (space: ISpace) => {
        try {
            const newSpace = await SpaceModel.create(space);
            return newSpace;
        } catch (error) {
            throw new Error("Erreur lors de la création de l'espace");
        }
    } 

    update = async (id: string, space: ISpace) => {
        try {
            const updatedSpace = await SpaceModel.findByIdAndUpdate(id, space, { new: true });
            return updatedSpace;
        } catch (error) {
            throw new Error("Erreur lors de la mise à jour de l'espace");
        }
    }
    
    delete = async (id: string) => {
        try {
            const deletedSpace = await SpaceModel.findByIdAndDelete(id);
            return deletedSpace;
        } catch (error) {
            throw new Error("Erreur lors de la suppression de l'espace");
        }
    }
}
export default new SpaceRepository();