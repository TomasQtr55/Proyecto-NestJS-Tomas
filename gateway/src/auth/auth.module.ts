import { Module } from '@nestjs/common';
import { AuthController } from './auth.contoller';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [AuthController],
})
export class AuthModule {}