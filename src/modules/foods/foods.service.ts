import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { S3Service } from 'src/core/storage/aws/s3.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';

@Injectable()
export class FoodsService {
  constructor(private prisma: PrismaService, private s3Service: S3Service) { }

  async prepareFoods(body: CreateFoodDto, file: Express.Multer.File) {
    const image = await this.s3Service.uploadFile(file, 'images')
    const createFood = await this.prisma.prisma.foods.create({ data: { price: +body.price, title: body.title, description: body.description, rating: body.rating } })
    const createImage = await this.prisma.prisma.foodImage.create({ data: { food_id: createFood.id, imageKey: image } })
    const data = await this.prisma.prisma.foods.findFirst({ where: { id: createFood.id }, include: { FoodImage: true } })
    return { data }
  }

  async updateFoods(id: string, data: UpdateFoodDto, file: Express.Multer.File) {
    const checkFoodId = await this.prisma.prisma.foods.findFirst({ where: { id }, include: { FoodImage: true } })
    if (!checkFoodId) throw new BadRequestException('Food not found')
    const updateFood = await this.prisma.prisma.foods.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.rating && { rating: data.rating }),
        ...(data.isdiscount !== undefined && { isdiscount: data.isdiscount }),
        ...(data.price !== undefined && { price: Number(data.price) }),
      },
    });

    const { imageKey } = checkFoodId.FoodImage[0]

    if (file != undefined) {
      if (imageKey) {
        await this.s3Service.deleteFile(imageKey)
      }
      const uploadImage = await this.s3Service.uploadFile(file, 'images')
      const updateImage = await this.prisma.prisma.foodImage.update({
        where: { food_id: id }, data: {
          imageKey: uploadImage, food_id: id
        }
      })
    }

    const returnData = await this.prisma.prisma.foods.findUnique({ where: { id }, include: { FoodImage: true } })
    return { data: returnData }
  }

  async getAllFoods() {
    return await this.prisma.prisma.foods.findMany({ include: { FoodImage: true, discount: true } })
  }

  async getOneFood(id: string) {
    const checkFoodId = await this.prisma.prisma.foods.findFirst({ where: { id }, include: { FoodImage: true } })
    if (!checkFoodId) throw new BadRequestException('Food not found')

    return { data: checkFoodId }
  }

  async deleteFood(id: string) {
    const checkFoodId = await this.prisma.prisma.foods.findFirst({ where: { id }, include: { FoodImage: true } })
    if (!checkFoodId) throw new BadRequestException('Food not found')
    const { imageKey } = checkFoodId.FoodImage[0]
    if (imageKey) {
      const deleteImage = await this.s3Service.deleteFile(imageKey)
    }
    await this.prisma.prisma.foods.delete({ where: { id } })
    return { message: 'Food deleted' }
  }
}
