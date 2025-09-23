import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Playlist } from "src/playlists/entities/playlist.entity";
import { Users } from "src/users/entities/user.entity";

@Table({ tableName: 'PlaylistSongs' })
export class PlaylistSong extends Model {
    @ForeignKey(() => PlaylistSong)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare playlistID: number;

    @ForeignKey(() => Users)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare userID: number;

    @BelongsTo(() => PlaylistSong)
    declare playlists: PlaylistSong;

    @BelongsTo(() => Users)
    declare users: Users;
};
