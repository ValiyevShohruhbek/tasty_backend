import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

interface ExtendedPrisma extends PrismaClient { }
@Injectable()
export class PrismaService implements OnModuleInit {
     public prisma: ExtendedPrisma;
     constructor() {
          this.prisma = new PrismaClient().$extends({
               result: {
                    foodImage: {
                         url: {
                              needs: { imageKey: true },
                              compute(foodImage) {
                                   if (foodImage.imageKey === null) return null;
                                   const url = process.env.CLOUD_FRONT_DOMAIN;
                                   const img_url = `${url}/${foodImage.imageKey}`;
                                   return img_url;
                              },
                         },
                    },
               },
          }) as unknown as ExtendedPrisma;
     }
     async onModuleInit() {
          try {
               await this.prisma.$connect();
          } catch (error) {
               console.log(error);
               process.exit(1);
          }
     }
}