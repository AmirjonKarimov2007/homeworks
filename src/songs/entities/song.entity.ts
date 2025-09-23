import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'Songs' })
export class Song extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    declare title: string;

    @Column({ type: DataType.INTEGER, allowNull: false })

    declare duration: number;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })

    declare artist: string;

}
