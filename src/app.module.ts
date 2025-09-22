import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthorModule } from './author/author.module';
import { SequelizeModule } from "@nestjs/sequelize";
import { Author } from "./author/entities/author.entity";
import { BookModule } from './book/book.module';
import { Book } from "./book/entities/book.entity";

@Module({
    imports: [
        ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
        SequelizeModule.forRoot({
            dialect: "postgres",
            host: String(process.env.DB_HOST),
            port: Number(process.env.DB_PORT),
            database: String(process.env.DB_NAME),
            username: String(process.env.DB_USER),
            password: String(process.env.DB_PASS),
            synchronize:true,
            autoLoadModels:true,
            models:[Author,Book],
            logging:false
        }),
        AuthorModule,
        BookModule
    ],
    exports: []
})

export class AppModule { };