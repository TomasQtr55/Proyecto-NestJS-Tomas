import { HttpException } from '@nestjs/common';
import { catchError, throwError } from 'rxjs';

export const handleRpcError = () =>
  catchError((error) =>
    throwError(() => new HttpException(error.message, error.status ?? 500))
  );