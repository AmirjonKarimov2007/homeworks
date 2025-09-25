import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Animal } from './entities/animal.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handle-error';
import { successResponse } from 'src/utils/success.res';
import { Category } from 'src/categories/entities/category.entity';

@Injectable()
export class AnimalsService {
  constructor(
    @InjectRepository(Animal) private readonly animalRepo: Repository<Animal>,
    @InjectRepository(Category) private readonly categoryRepo: Repository<Category>,

  ) { }
  async create(createAnimalDto: CreateAnimalDto) {
    try {
      const category = await this.categoryRepo.findOne({ where: { id: createAnimalDto.categoryId } });
      if (!category) {
        throw new NotFoundException('Category Not found')
      };

      const animal = this.animalRepo.create({ ...createAnimalDto, category });

      const newAnimal = await this.animalRepo.save(animal);
      return successResponse(newAnimal);
    } catch (error) {
      handleError(error)
    }
  }

  async findAll() {
    try {
      const animal = await this.animalRepo.find({
        order: { createdAt: 'desc' },
        relations: ['category']
      });
      return successResponse(animal);
    } catch (error) {
      handleError(error);
    };
  };

  async findOne(id: number) {
    try {
      const animal = await this.animalRepo.findOne({
        where: { id },
        relations: ['category']
      });

      if (!animal) {
        throw new NotFoundException('Animal is not found');
      }

      return successResponse(animal);
    } catch (error) {
      handleError(error);
    }
  }


  async update(id: number, updateAnimalDto: UpdateAnimalDto) {
    try {

      const animal = await this.animalRepo.update(id, updateAnimalDto);
      if (!animal) {
        throw new NotFoundException('Animal is not found');
      }
      const newAnimal = await this.animalRepo.findOne({ where: { id: id } })
      return successResponse({ newAnimal })
    } catch (error) {
      handleError(error)
    }
  }

  async remove(id: number) {
    try {
      const animal = await this.animalRepo.findOne({ where: { id: id } })

      if (!animal) {
        throw new NotFoundException('Animal is not found');
      }
      await this.animalRepo.delete({ id })
      return successResponse(['Animal is deleted successfully'])
    } catch (error) {
      handleError(error)
    }
  }
}
