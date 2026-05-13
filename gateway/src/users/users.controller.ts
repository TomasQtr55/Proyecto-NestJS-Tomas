import { Controller, Get, Post, Put, Delete, Body, Param, Inject, ParseIntPipe } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { handleRpcError } from 'src/common/operators/handle.rpc.operator';

@Controller('users')
export class UsersController {
    constructor(
        @Inject('USER_MS') private readonly userMs: ClientProxy
    ) { }

    @Post()
    create(@Body() createUserDto: any) {
        return this.userMs.send(
            { cmd: 'user.create' }
            , createUserDto)
            .pipe(handleRpcError());
    }

    @Get()
    findAll() {
        return this.userMs.send({ cmd: 'user.findAll' }, {}).pipe(handleRpcError());
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.userMs.send({ cmd: 'user.findOne' }, id).pipe(handleRpcError());
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: any) {
        return this.userMs.send({ cmd: 'user.update' }, { id, ...updateUserDto }).pipe(handleRpcError());
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.userMs.send({ cmd: 'user.remove' }, id).pipe(handleRpcError());
    }
}
