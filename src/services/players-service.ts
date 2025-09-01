import HttpResponse from "../models/http-response-model";
import { PlayerModel } from "../models/player-model";
import StatisticsModel from "../models/statistics-model";
import { deletePlayer, findAllPlayers, findAndUpdatePlayer, findPlayerById, insertPlayer } from "../repositories/players-repository";
import { badRequest, created, noContent, ok } from "../utils/http-helper";

export const getPlayerService = async (): Promise<HttpResponse> => {
    const data = await findAllPlayers();
    let res = null;

    if(data){
        res = await ok(data);
    } else {
        res = await noContent();
    }

    return res;
}

export const getPlayerByIdService = async (id: number): Promise<HttpResponse> => {
    const data = await findPlayerById(id);
    let res = null;

    if(!data){
        res = await noContent();
    } else {
        res = await ok(data);
    }

    return res;
}

export const createPlayerService = async (player: PlayerModel): Promise<HttpResponse> => {
    let resp = null;

    if(!player || Object.keys(player).length === 0){
        resp = await badRequest("No Information");
    } else {
        let isCreated = await insertPlayer(player);

        if(isCreated) {
            resp = await created(player);
        } else {
            resp = await badRequest("Player already exists");
        }
    }

    return resp;
}

export const updatePlayerService = async (id: number, stats: StatisticsModel): Promise<HttpResponse> => {
    let resp = null;

    if(!stats || Object.keys(stats).length === 0){
        resp = await badRequest("No Information");
    } else {
        let updated = await findAndUpdatePlayer(id, stats);

        if(updated){
            resp = await ok({ message: "Updated successfully" });
        } else {
            resp = await badRequest("Player Not Found");
        }
    }
    
    return resp;
}

export const deletePlayerService = async (id: number): Promise<HttpResponse> => {
    let resp = null;
    let isDeleted = await deletePlayer(id);

    if(isDeleted){
        resp = await ok({ message: "Deleted successfully" })
    } else {
        resp = await badRequest("Player Not Found");
    }

    return resp;
}