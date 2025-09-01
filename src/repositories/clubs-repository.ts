import ClubModel from "../models/club-model";
import fs from "fs";

export const findAllClubs = async (): Promise<ClubModel[]> => {
    const data = fs.readFileSync("./src/data/clubs.json", "utf-8");
    const clubs: ClubModel[] = JSON.parse(data);

    return clubs;
}