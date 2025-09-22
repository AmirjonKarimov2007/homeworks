import { AllowNull, Column, DataType, ForeignKey, HasMany, Model, Table } from "sequelize-typescript";
import { Book } from "src/book/entities/book.entity";

@Table({ tableName: 'authors' })
export class Author extends Model {
    @Column({
        allowNull: false,
        type: DataType.STRING

    })
    declare fullname: string

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true

    })
    declare phoneNumber: string;

    @HasMany(() => Book, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    books: Book[];

}
