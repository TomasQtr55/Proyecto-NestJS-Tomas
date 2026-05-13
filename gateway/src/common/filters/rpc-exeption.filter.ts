import { Catch, ArgumentsHost, ExceptionFilter } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import { Response } from "express";


@Catch(RpcException)
export class RpcExceptionFilter implements ExceptionFilter {
    catch(exception: RpcException,  host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        const rpcError = exception.getError()

        if (typeof rpcError === 'object' && 'status' in rpcError) {
            const { status, message } = rpcError as { status: number; message: string};
            return response.status(status).json({statusCode: status, message}) 
        }


        return response.status(500).json({
            statusCode: 500,
            message: rpcError
        });
    }
}