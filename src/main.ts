import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(compression())
  app.setGlobalPrefix('/api')
  app.enableCors({
    origin: ['http://127.0.0.1:5500', 'https://myfrontend.com'], // faqat shu domenlarga ruxsat
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], // qaysi metodlarga ruxsat
    allowedHeaders: ['Content-Type', 'Authorization'], // headerlar
    credentials: true, // cookie, auth header yuborish uchun
  });

  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
