import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlaylistDto } from './dto/create-playlist.dto';
import { UpdatePlaylistDto } from './dto/update-playlist.dto';
import { Playlist } from './entities/playlist.entity';
import { InjectModel } from '@nestjs/sequelize';
import { Users } from 'src/users/entities/user.entity';
import { handleError } from 'src/utils/error-handle';
import { successResponse } from 'src/utils/success-response';

@Injectable()
export class PlaylistsService {
  constructor(
    @InjectModel(Playlist) private readonly playlistModel: typeof Playlist,
    @InjectModel(Users) private readonly usersModel: typeof Users,
  ) { }
  async create(createPlaylistDto: CreatePlaylistDto) {
    try {
      const user = await this.usersModel.findByPk(createPlaylistDto.userID)
      if (!user) {
        throw new ConflictException('USER NOT FOUND')
      };
      const playlist = await this.playlistModel.findOne({ where: { title: createPlaylistDto.title } })
      if (playlist) {
        throw new ConflictException(`${createPlaylistDto.title} is already exists`)
      }
      const newPlaylist = await this.playlistModel.create({ ...createPlaylistDto })
      return successResponse(newPlaylist);
    } catch (error) {
      handleError(error);
    };
  };

  async findAll() {
    try {
      const playlists = await this.playlistModel.findAll({ include: { all: true } });
      return successResponse(playlists, 200);
    } catch (error) {
      handleError(error)
    };
  };

  async findOne(id: number) {
    try {
      const playlist = await this.playlistModel.findByPk(id, { include: { all: true } })
      if (!playlist) {
        throw new NotFoundException('PLAYLIST NOT FOUND')
      };

      return successResponse(playlist, 200);
    } catch (error) {
      handleError(error)
    };
  };
  // Update Playlist Section
  async update(id: number, updatePlaylistDto: UpdatePlaylistDto) {
    try {
      const playlist = await this.playlistModel.findByPk(id)
      if (!playlist) {
        throw new NotFoundException('PLAYLIST NOT FOUND')
      };
      const updatedPlaylist = await this.playlistModel.update(updatePlaylistDto, { where: { id }, returning: true })
      return successResponse(updatedPlaylist, 200)

    } catch (error) {
      return handleError(error)
    };
  };
  // Delete Playlist section
  async remove(id: number) {
    const playlist = await this.playlistModel.findByPk(id)
    if (!playlist) {
        throw new NotFoundException('PLAYLIST NOT FOUND')
    };

    const delPlaylist = await this.playlistModel.destroy({where: {id}})
    return {
      message:"Playlist Deleted Successfully"
    }

  };
};
