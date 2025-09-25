import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from './categories/categories.module';
import { AnimalsModule } from './animals/animals.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgres://postgres:12345678@localhost:5432/nest2',
      autoLoadEntities: true,
      synchronize: true

    }),
    CategoriesModule,
    AnimalsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
