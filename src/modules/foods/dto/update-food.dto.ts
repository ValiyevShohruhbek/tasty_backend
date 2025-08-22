import { IsBoolean, IsOptional, IsString } from "class-validator"

export class UpdateFoodDto {
     @IsString()
     @IsOptional()
     title: string

     @IsString()
     @IsOptional()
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
