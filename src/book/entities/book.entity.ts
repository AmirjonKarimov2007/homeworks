import { BelongsTo, Column, DataType, ForeignKey,Model,  Table } from "sequelize-typescript";
import { Author } from "src/author/entities/author.entity";

@Table({ tableName: 'Book' })
export class Book extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,

    })
    declare title: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare genre: string;

    @ForeignKey(() => Author)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare author_id: number

    @BelongsTo(() => Author)
    declare author: Author
};