import { isNotEmpty, IsString, IsNotEmpty, IsNumber } from "class-validator";

export class CreatePlaylistDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    @IsNumber()
    userID: number;
}
