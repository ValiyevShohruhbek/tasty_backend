import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/update-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }
  @Post('register')
  async register(@Body() data: RegisterAuthDto, @Res({ passthrough: true }) res: Response) {
    const { token, userData } = await this.authService.register(data)
    res.cookie('token', token, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 1000,
      secure: false,
      sameSite: 'lax',
    });

    return { token, data: userData }
  }

  @Post('login')
  async login(@Body() data: LoginAuthDto, @Res({ passthrough: true }) res: Response) {
    const { token, userData } = await this.authService.login(data)
    res.cookie('token', token, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 1000,
      secure: false,
      sameSite: 'lax',
    });

    return { token, userData }
  }


  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleOauthRedirect() {
  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async oauthGoogleCallback(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const userData = req['user'];
    const { token, data } = await this.authService.registerGoogle(userData)
    res.cookie('token', token, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 1000,
      secure: false,
      sameSite: 'lax',
    });

    return { token, data }
  }
}
