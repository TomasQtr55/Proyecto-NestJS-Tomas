import { Injectable, Logger } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { createUserSchema, updateUserSchema } from './dto/user.schemas';
import * as bcrypt from "bcrypt"

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private readonly prisma: PrismaService) {}

  private validate<T>(schema: any, data: T): T {
    const { error, value } = schema.validate(data, { abortEarly: false });
    if (error) {
      throw new RpcException({
        status: 400,
        message: error.details.map((d: any) => d.message),
      });
    }
    return value;
  }

  // ─── Crear usuario ────────────────────────────────────────────────────────

  async create(createUserDto: CreateUserDto) {
    const data = this.validate(createUserSchema, createUserDto);

    const exists = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (exists) {
      throw new RpcException({
        status: 409,
        message: 'Ya existe un usuario con ese email',
      });
    }


    try {

      const hashedPassword =  await bcrypt.hash(data.password, 10)

      const user = await this.prisma.user.create({ 
        data:{
          ...data,
          password: hashedPassword
        }
       });
      this.logger.log(`Usuario creado: ${user.email}`);

      const { password , ...userComplete} = user
      return userComplete;
    } catch (error) {
      this.logger.error(`Error al crear usuario: ${error}`);
      throw new RpcException({
        status: 500,
        message: 'Error interno al crear el usuario',
      });
    }
  }



  async findAll() {
    // Error inesperado: puede fallar si la DB no responde
    try {
      return await this.prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          updatedAt: true,
          password: false,
        },
      });
    } catch (error) {
      this.logger.error(`Error al obtener usuarios: ${error}`);
      throw new RpcException({
        status: 500,
        message: 'Error interno al obtener los usuarios',
      });
    }
  }



  async findOne(id: number) {
    let user;

    // Error inesperado: separamos la consulta del manejo del resultado
    try {
      user = await this.prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          updatedAt: true,
          password: false,
        },
      });
    } catch (error) {
      this.logger.error(`Error al consultar usuario ${id}: ${error}`);
      throw new RpcException({
        status: 500,
        message: 'Error interno al buscar el usuario',
      });
    }

    // Error esperado: el usuario no existe
    if (!user) {
      throw new RpcException({
        status: 404,
        message: `Usuario con id ${id} no encontrado`,
      });
    }

    return user;
  }

  // ─── Actualizar ───────────────────────────────────────────────────────────

  async update(id: number, updateUserDto: UpdateUserDto) {
    const data = this.validate(updateUserSchema, updateUserDto);

    
    await this.findOne(id);

    // Error inesperado: puede fallar por problemas de conexión o constraints
    try {

      if (data.password) {
        data.password = await bcrypt.hash(data.password, 10)
       }
      const updated = await this.prisma.user.update({
        where: { id },
        data,
      });
      this.logger.log(`Usuario actualizado: ${updated.email}`);

      const {password, ...userUpdate} = updated
      return userUpdate;
    } catch (error) {
      this.logger.error(`Error al actualizar usuario ${id}: ${error}`);
      throw new RpcException({
        status: 500,
        message: 'Error interno al actualizar el usuario',
      });
    }
  }

  // ─── Eliminar ─────────────────────────────────────────────────────────────

  async remove(id: number) {
    // Error esperado: reutilizamos findOne que ya maneja el 404
    await this.findOne(id);

    // Error inesperado: puede fallar por problemas de conexión o foreign keys
    try {
      await this.prisma.user.delete({ where: { id } });
      this.logger.log(`Usuario eliminado: id ${id}`);
      return { message: `Usuario ${id} eliminado correctamente` };
    } catch (error) {
      this.logger.error(`Error al eliminar usuario ${id}: ${error}`);
      throw new RpcException({
        status: 500,
        message: 'Error interno al eliminar el usuario',
      });
    }
  }
}