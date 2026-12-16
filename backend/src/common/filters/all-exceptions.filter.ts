import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response, Request} from 'express';

interface ErrorResponsePayload {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  message: string | string[];
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter{

  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
     const ctx = host.switchToHttp();
     const response = ctx.getResponse<Response>();
     const request = ctx.getRequest<Request>();

     const status = exception instanceof HttpException
       ? exception.getStatus()
       : HttpStatus.INTERNAL_SERVER_ERROR;

     let message: string | string[] = "Internal server error";

     if (exception instanceof HttpException){
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string'){
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null && 'message' in exceptionResponse){
        message = (exceptionResponse as {message: string | string[]}).message;
      }
     }else if (exception instanceof Error){
       this.logger.error(
         `Unhandled Exception on ${request.method} ${request.url}: ${exception.message}`,
         exception.stack,
       )
     }

    const payload:ErrorResponsePayload = {
       statusCode: status,
       timestamp: new Date().toISOString(),
       path: request.url,
       method: request.method,
       message,
    }

     response.sendStatus(status).json(payload);

  }
}
























