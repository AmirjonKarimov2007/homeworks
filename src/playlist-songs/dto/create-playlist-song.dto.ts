import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreatePlaylistSongDto {
    @IsNumber()
    @IsNotEmpty()
    playlistID: number;

    @IsNumber()
    @IsNotEmpty()
    userID: number;
}
