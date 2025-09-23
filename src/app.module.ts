import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { Users } from './users/entities/user.entity';
import { PlaylistsModule } from './playlists/playlists.module';
import { Playlist } from './playlists/entities/playlist.entity';
import { SongsModule } from './songs/songs.module';
import { Song } from './songs/entities/song.entity';
import { PlaylistSongsModule } from './playlist-songs/playlist-songs.module';
import { PlaylistSong } from './playlist-songs/entities/playlist-song.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true
    }),

    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: String(process.env.DB_HOST),
      port: Number(process.env.DB_PORT),
      username: String(process.env.DB_USER),
      password: String(process.env.DB_PASS),
      database: String(process.env.DB_NAME),
      models: [Users, Playlist, Song, PlaylistSong],
      autoLoadModels: true,
      synchronize: true,
      logging: false
    }),

    UsersModule,

    PlaylistsModule,

    SongsModule,

    PlaylistSongsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
