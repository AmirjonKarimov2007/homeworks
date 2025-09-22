import { ConflictException, HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { handleRetry, InjectModel } from '@nestjs/sequelize';
import { Author } from './entities/author.entity';
import { where } from 'sequelize';
import { successResponse } from './utils/success-res';
import { handleError } from './utils/handle-error';

@Injectable()
export class AuthorService {
  constructor(
    @InjectModel(Author) private readonly authorModel: typeof Author
  ) { };

  async create(createAuthorDto: CreateAuthorDto) {
    try {
      const { phoneNumber } = createAuthorDto
      const author = await this.authorModel.findOne({ where: { phoneNumber: phoneNumber } })
      if (author) {
        throw new ConflictException(`Phone number is already exists`)
      }
      const newAuthor = await this.authorModel.create({ ...createAuthorDto });
      return successResponse(newAuthor)
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
    try {
      const authors = await this.authorModel.findAll()
      return successResponse(authors, 200)
    } catch (error) {
      handleRetry(error)
    }


  }

  async findOne(id: number) {
    try {
      const author = await this.authorModel.findByPk(id);
      if (!author) {
        throw new NotFoundException(`Author not found`);
      };
      return successResponse(author, 200);
    } catch (error) {
      handleError(error);
    };
  };

  async update(id: number, updateAuthorDto: UpdateAuthorDto) {
    try {
      const author = await this.authorModel.update(updateAuthorDto, {
        where: { id }, returning: true
      });
      if (author[0] === 0) {
        throw new NotFoundException('Author not found for update')
      };

      return successResponse(author)
    } catch (error) {
      return handleError(error)
    }
  }

  async remove(id: number) {
    try {
      const author = await this.authorModel.destroy({ where: { id: id } })
    
      if (!author) {
        throw new NotFoundException('Author Not found')
      };
      return {message:'Author is deleted successfully'}

    } catch (error) {
      handleError(error)
    }
  }
}
