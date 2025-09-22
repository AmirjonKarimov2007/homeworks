import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { handleRetry, InjectModel } from '@nestjs/sequelize';
import { Users } from './entities/user.entity';
import { handleError } from 'src/utils/error-handle';
import { successResponse } from 'src/utils/success-response';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(Users) private readonly usersModel: typeof Users
  ) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const user = await this.usersModel.findOne({ where: { email: createUserDto.email } })
      if (user) {
        throw new ConflictException('User is already exist')
      }

      const newUser = await this.usersModel.create({ ...createUserDto })

      return successResponse(newUser)
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
    try {
      const users = await this.usersModel.findAll({ include: { all: true } });
      return successResponse(users, 200)
    } catch (error) {
      handleRetry(error)
    }
  }

  async findOne(id: number) {
    try {
      const user = await this.usersModel.findByPk(id,{ include: { all: true } });
      if (!user) {
        throw new NotFoundException('User not found')
      };
      return successResponse(user, 200)
    } catch (error) {
      handleError(error)
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const user = await this.usersModel.findByPk(id)
      if (!user) {
        throw new NotFoundException('User not found')
      };
      const updatedUser = await this.usersModel.update(updateUserDto, { where: { id }, returning: true })
      return successResponse(updatedUser, 200)
    } catch (error) {
      handleError(error)
    }
  }

  async remove(id: number) {
    try {
      const user = await this.usersModel.findByPk(id)
      if (!user) {
        throw new NotFoundException('User not found')
      };
      await this.usersModel.destroy({ where: { id } })
      return successResponse({ message: "User is Deleted successfully" }, 204)
    } catch (error) {
      handleError(error)
    }
  }
}
