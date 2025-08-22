import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { DatabaseModule } from "./database/database.module";
import { StorageModule } from "./storage/storage.module";
@Module({
     imports: [JwtModule.registerAsync({
          global: true,
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: async (configService: ConfigService) => {
               return {
                    secret: configService.get('JWT_SECRET'),
                    signOptions: { expiresIn: '3h' }
               }
          }
     }), ConfigModule.forRoot({
          envFilePath: '.env',
          isGlobal: true,
     }), DatabaseModule, StorageModule
     ],
     providers: [],
     exports: [DatabaseModule, StorageModule]
})

export class CoreModule { }