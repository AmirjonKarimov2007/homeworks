import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.setGlobalPrefix('api/v1')
  const PORT = process.env.PORT;
  await app.listen(PORT ?? 3030, () => console.log(`🚀 Server is running on: http://localhost:${PORT}`)
  );
}
bootstrap();
