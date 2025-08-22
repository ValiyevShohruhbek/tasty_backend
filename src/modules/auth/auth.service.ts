import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { PrismaService } from 'src/core/database/prisma.service';
import { RegisterAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/update-auth.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private jwtService: JwtService) { }

  async register(data: RegisterAuthDto) {
    const checkUser = await this.prisma.prisma.users.findFirst({ where: { email: data.email } })
    if (checkUser) throw new ConflictException('User already exists')
    const hashedPassword = await bcrypt.hash(data.password!, 12)
    const saveUser = await this.prisma.prisma.users.create({ data: { ...data, password: hashedPassword } })
    const token = this.jwtService.sign({ id: saveUser.id, role: saveUser.role })
    const { password, ...userWithoutPassword } = saveUser;
    return {
      userData: userWithoutPassword,
      token,
    };
  }


  async login(data: LoginAuthDto) {
    const { email } = data
    const checkEmail = await this.prisma.prisma.users.findFirst({ where: { email } })
    if (checkEmail) {
      const token = await this.jwtService.signAsync({ id: checkEmail.id, role: checkEmail.role })
      return { token, userData: checkEmail }
    }

    throw new BadRequestException('You not found')
  }

  async registerGoogle(data: any) {
    const {
      provider,
      providerId,
      email,
      firstName,
    } = data

    const checkEmail = await this.prisma.prisma.users.findFirst({ where: { email } })
    if (checkEmail) {
      const token = await this.jwtService.signAsync({ id: checkEmail.id, role: checkEmail.role })
      return { token, data: checkEmail }
    }
    const createUser = await this.prisma.prisma.users.create({ data: { email, name: firstName, oauth_account_user: true } })
    const plusOauth = await this.prisma.prisma.oauthAccounts.create({ data: { provider, provider_id: providerId, user_id: createUser.id } })
    const token = await this.jwtService.signAsync({ id: createUser.id, role: createUser.role })
    return { token, data: createUser }
  }
}
