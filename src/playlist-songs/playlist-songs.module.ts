import { Module } from '@nestjs/common';
import { PlaylistSongsService } from './playlist-songs.service';
import { PlaylistSongsController } from './playlist-songs.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Playlist } from 'src/playlists/entities/playlist.entity';
import { Users } from 'src/users/entities/user.entity';
import { PlaylistSong } from './entities/playlist-song.entity';

@Module({
  imports:[SequelizeModule.forFeature([Playlist,Users,PlaylistSong])],
  controllers: [PlaylistSongsController],
  providers: [PlaylistSongsService],
})
export class PlaylistSongsModule {}
