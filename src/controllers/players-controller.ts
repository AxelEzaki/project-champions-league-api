import { Request, Response } from "express";
import { createPlayerService, deletePlayerService, getPlayerByIdService, getPlayerService, updatePlayerService } from "../services/players-service";
import StatisticsModel from "../models/statistics-model";

export const getPlayer = async (req: Request, resp: Response) => {
    const httpResponse = await getPlayerService();

    resp.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getPlayerById = async (req: Request, resp: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await getPlayerByIdService(id);

    resp.status(httpResponse.statusCode).json(httpResponse.body);
}

export const postPlayer = async (req: Request, resp: Response) => {
    const bodyValue = req.body;
    const httpResponse = await createPlayerService(bodyValue);

    resp.status(httpResponse.statusCode).json(httpResponse.body);
}

export const updatePlayer = async (req: Request, resp: Response) => {
    const id = parseInt(req.params.id);
    const bodyValue: StatisticsModel = req.body;

    const httpResponse = await updatePlayerService(id, bodyValue);

    resp.status(httpResponse.statusCode).json(httpResponse.body);
}

export const deletePlayer = async (req: Request, resp: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await deletePlayerService(id);

    resp.status(httpResponse.statusCode).json(httpResponse.body);
}