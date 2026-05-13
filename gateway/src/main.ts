import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { envs } from './config/env';
import { RpcExceptionFilter } from './common/filters/rpc-exeption.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger(`Gateway`)



  await app.listen(envs.PORT);
  logger.log(`El Gateway esta corriendo en el ${envs.PORT}`)
}
bootstrap();
