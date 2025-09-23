import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlaylistSongDto } from './dto/create-playlist-song.dto';
import { UpdatePlaylistSongDto } from './dto/update-playlist-song.dto';
import { InjectModel } from '@nestjs/sequelize';
import { PlaylistSong } from './entities/playlist-song.entity';
import { handleError } from 'src/utils/error-handle';
import { Users } from 'src/users/entities/user.entity';
import { Playlist } from 'src/playlists/entities/playlist.entity';
import { successResponse } from 'src/utils/success-response';

@Injectable()
export class PlaylistSongsService {
  constructor(
    @InjectModel(PlaylistSong) private readonly playlistsongModel: typeof PlaylistSong,
    @InjectModel(Users) private readonly userModel: typeof PlaylistSong,
    @InjectModel(Playlist) private readonly playlistModel: typeof PlaylistSong
  ) { }

  async create(createPlaylistSongDto: CreatePlaylistSongDto) {
    try {
      const userID = createPlaylistSongDto.userID;
      const playlistID = createPlaylistSongDto.playlistID;

      const user = await this.userModel.findByPk(userID);
      const playlist = await this.playlistModel.findByPk(playlistID);
      if (!user) {
        throw new NotFoundException('User is not found');
      };

      if (!playlist) {
        throw new NotFoundException('Playlist is not found');
      };
      const newplaylistSong = await this.playlistsongModel.create({ ...createPlaylistSongDto });
      return successResponse(newplaylistSong);

    } catch (error) {
      handleError(error)
    }
  }

  findAll() {
    return `This action returns all playlistSongs`;
  }

  findOne(id: number) {
    return `This action returns a #${id} playlistSong`;
  }

  update(id: number, updatePlaylistSongDto: UpdatePlaylistSongDto) {
    return `This action updates a #${id} playlistSong`;
  }

  remove(id: number) {
    return `This action removes a #${id} playlistSong`;
  }
}
