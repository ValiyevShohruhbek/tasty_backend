import { Body, Controller, Delete, Get, Param, Post, Put, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { FoodsService } from './foods.service';

@Controller('foods')
export class FoodsController {
  constructor(private readonly foodsService: FoodsService) { }
  @Post('create')
  @UseInterceptors(FileInterceptor('image'))
  async prepareFoods(@Body() data: CreateFoodDto, @UploadedFile() file: Express.Multer.File) {
    return await this.foodsService.prepareFoods(data, file)
  }

  @Put('update/:id')
  @UseInterceptors(FileInterceptor('image'))
  async updateFoods(@Body() data: UpdateFoodDto, @Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
    return await this.foodsService.updateFoods(id, data, file)
  }

  @Get()
  async getAllFoods() {
    return await this.foodsService.getAllFoods()
  }

  @Get(':id')
  async getOneFood(@Param('id') id: string) {
    return await this.foodsService.getOneFood(id)
  }

  @Delete('delete/:id')
  async deleteFood(@Param('id') id: string) {
    return await this.foodsService.deleteFood(id)
  }
}
