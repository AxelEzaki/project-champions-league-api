import HttpResponse from "../models/http-response-model";
import { findAllClubs } from "../repositories/clubs-repository";
import { noContent, ok } from "../utils/http-helper";

export const getClubsService = async (): Promise<HttpResponse> => {
    const data = await findAllClubs();
    let response = null;

    if(data && data.length > 0){
        response = await ok(data);
    } else {
        response = await noContent();
    }

    return response;
}