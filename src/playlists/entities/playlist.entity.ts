import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Users } from "src/users/entities/user.entity";

@Table({ tableName: 'Playlists' })
export class Playlist extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique:true
    })
    declare title: string;

    @ForeignKey(() => Users)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare userID: number

    @BelongsTo(()=>Users)
    declare user: Users
}
