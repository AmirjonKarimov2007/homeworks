import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT
  app.useGlobalPipes(new ValidationPipe());
  app.setGlobalPrefix('api/v1')
  await app.listen(PORT ?? 3030, () => console.log(`Server is running on PORT: ${PORT}`));
}
bootstrap();
