import { Controller, Post, Body, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Request } from 'express';
import { request } from 'http';
import { BlockIpGuard } from 'src/common/guards/block-ip.guard';
import { BlockIpService } from 'src/common/services/block-ip.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly blockIpService: BlockIpService) {}

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @UseGuards(BlockIpGuard)
    @Throttle({ default: { ttl: 60000 , limit: 5} })
    async login (@Body() body: any, @Req() request: Request){

    const { ip, attemptsKey, blockKey, endpoint} = (request as any).ipData

        // Simulamos credenciales válidas
    const validEmail = 'admin@test.com';
    const validPassword = '123456';

    const isValid = body.email === validEmail && body.password === validPassword;

    if (!isValid) {
      // Registramos el intento fallido
      await this.blockIpService.RegisterFailed(
        ip,
        endpoint,
        attemptsKey,
        blockKey,
      );

      return {
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Credenciales inválidas',
      };
    }

    // Login exitoso — reseteamos el contador
    await this.blockIpService.resetAttempts(attemptsKey);

    return {
      statusCode: HttpStatus.OK,
      message: 'Login exitoso',
      token: 'jwt-simulado-xyz123',
    };


    }
}