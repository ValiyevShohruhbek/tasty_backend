import { IsBoolean, IsOptional, IsString } from "class-validator";

export class CreateFoodDto {
     @IsString()
     title: string

     @IsString()
     price: string

     @IsString()
     @IsOptional()
     description: string

     @IsString()
     @IsOptional()
     rating: number

     @IsBoolean()
     @IsOptional()
     isdiscount: boolean
}
