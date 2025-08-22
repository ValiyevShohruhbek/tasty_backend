import { IsEmail, IsOptional, IsString, IsBoolean, MinLength } from 'class-validator';

export class RegisterAuthDto {
     @IsOptional()
     @IsString()
     name?: string;

     @IsEmail()
     email: string;

     @IsOptional()
     @IsString()
     @MinLength(6)
     password?: string;

     @IsOptional()
     @IsBoolean()
     oauth_account_user?: boolean;
}
