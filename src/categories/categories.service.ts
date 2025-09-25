import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handle-error';
import { successResponse } from 'src/utils/success.res';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private readonly categoryRepo: Repository<Category>
  ) { }
  async create(createCategoryDto: CreateCategoryDto) {
    try {
      const category = await this.categoryRepo.findOne({ where: { name: createCategoryDto.name } })

      if (category) {
        throw new NotFoundException('Category not found')
      }
      const newCategory = await this.categoryRepo.save(createCategoryDto)
      
      return successResponse(newCategory)
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
    try {

      const categories = await this.categoryRepo.find({
        order: { id: 'DESC' },
        relations:['animal']
      });


      return successResponse(categories)
    } catch (error) {
      handleError(error)
    }
  }

  async findOne(id: number) {
    try {
      const category = await this.categoryRepo.findOne({ where: { id } })

      if (!category) {
        throw new NotFoundException('Category not found')
      }
      return successResponse(category)
    } catch (error) {
      handleError(error)
    }
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    try {
      await this.categoryRepo.update({ id }, updateCategoryDto);

      const category = await this.categoryRepo.findOne({ where: { id } })


      return category;
    } catch (error) {
      handleError(error);
    };
  };

  async remove(id: number) {
    try {
      const category = await this.categoryRepo.findOneBy({ id });
      if (!category) {
        throw new NotFoundException('Category Not Found')
      };

      await this.categoryRepo.delete({ id })
      return successResponse(['Category is deleted successfully'])
    } catch (error) {
      handleError(error)
    }
  };
};
