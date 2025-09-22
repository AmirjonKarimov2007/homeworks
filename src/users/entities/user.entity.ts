import {  Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Playlist } from "src/playlists/entities/playlist.entity";

@Table({ tableName: 'Users' })
export class Users extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    declare fullname: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
        unique: true
    })
    declare email: string;

    @Column({
        type: DataType.STRING,
        allowNull: true,
    })
    declare password: string;

    @HasMany(() => Playlist,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare playlists: Playlist[]
}
