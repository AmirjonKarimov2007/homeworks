import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Song } from './entities/song.entity';
import { handleError } from 'src/utils/error-handle';
import { successResponse } from 'src/utils/success-response';

@Injectable()
export class SongsService {
  constructor(
    @InjectModel(Song) private readonly songModel: typeof Song
  ) { }

  async create(createSongDto: CreateSongDto) {
    try {
      const newSong = await this.songModel.create({ ...createSongDto })
      return successResponse(newSong)
    } catch (error) {
      handleError(error)
    }
  }
  // Get All Songs
  async findAll() {
    try {
      const songs = await this.songModel.findAll()
      return successResponse(songs, 200)
    } catch (error) {
      handleError(error)
    }
  }

  async findOne(id: number) {
    try {
      const song = await this.songModel.findByPk(id)
      if (!song) {
        throw new NotFoundException('SONG NOT FOUND')
      };
      return successResponse(song, 200);
    } catch (error) {
      handleError(error)
    }
  }

  async update(id: number, updateSongDto: UpdateSongDto) {
    try {
      const song = await this.songModel.findByPk(id);
      if (!song) {
        throw new NotFoundException('SONG NOT FOUND')
      };
      const updatedSong = await this.songModel.update(updateSongDto, { where: { id }, returning: true });
      return successResponse(updatedSong, 200);
    } catch (error) {
      handleError(error);
    };
  };

  async remove(id: number) {
    try {
      const song = await this.songModel.findByPk(id);
      if (!song) {
        throw new NotFoundException('SONG NOT FOUND')
      };

      await this.songModel.destroy({ where: { id } })
      return successResponse({data:'SONG IS DELETED SUCCESSFULLT'})
    } catch (error) {
      handleError(error)
    }
  };
}
