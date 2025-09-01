import { Request, Response } from "express";
import { getClubsService } from "../services/clubs-service";
import HttpResponse from "../models/http-response-model";

export const getClubs = async (req: Request, resp: Response) => {
    const httpResponse: HttpResponse = await getClubsService();

    resp.status(httpResponse.statusCode).json(httpResponse.body);
}