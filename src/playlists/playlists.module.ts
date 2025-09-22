import { Module } from '@nestjs/common';
import { PlaylistsService } from './playlists.service';
import { PlaylistsController } from './playlists.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Playlist } from './entities/playlist.entity';
import { Users } from 'src/users/entities/user.entity';

@Module({
  imports:[SequelizeModule.forFeature([Playlist,Users])],
  controllers: [PlaylistsController],
  providers: [PlaylistsService],
})
export class PlaylistsModule {}
