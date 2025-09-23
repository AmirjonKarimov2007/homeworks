import { IsNotEmpty, isNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateSongDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsNumber()
    @IsNotEmpty()
    duration: number;

    @IsString()
    @IsNotEmpty()
    artist: string;
}
