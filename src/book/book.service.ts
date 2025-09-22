import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Book } from './entities/book.entity';
import { handleError } from 'src/author/utils/handle-error';
import { Author } from 'src/author/entities/author.entity';
import { successResponse } from 'src/author/utils/success-res';

@Injectable()
export class BookService {
  constructor(
    @InjectModel(Book) private readonly bookModel: typeof Book,
    @InjectModel(Author) private readonly authorModel: typeof Author,
  ) { }

  async create(createBookDto: CreateBookDto) {
    try {
      const author = await this.authorModel.findByPk(createBookDto.author_id);
      if (!author) {
        throw new NotFoundException('Author not found')
      };
      const newBook = await this.bookModel.create({ ...createBookDto });
      return successResponse(newBook)
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
    try {
      const books = await this.bookModel.findAll({ include: { model: Author } });

      return successResponse(books)
    } catch (error) {
      return handleError(error)
    }
  }

  async findOne(id: number) {
    try {
      const book = await this.bookModel.findByPk(id, { include: { all: true } });

      if (!book) {
        throw new NotFoundException('Book Not Found');
      };

      return successResponse(book);

    } catch (error) {
      handleError(error)
    }
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    try {
      const book = await this.bookModel.findByPk(id);

      if (!book) {
        throw new NotFoundException('Book Not Found');
      };



      const newBook = await this.bookModel.update(updateBookDto, {
        where: { id }, returning: true
      });
      if (newBook)
        return successResponse(newBook[1])


    } catch (error) {
      handleError(error)
    };
  };

  async remove(id: number) {
    try {
      const book = await this.bookModel.destroy({ where: { id: id }})
      if(!book){
        throw new NotFoundException('Book not found')
      }
      return successResponse({message: "Book is deleted Successfully"})
    } catch (error) {
      return handleError(error)
    }
  }
}
