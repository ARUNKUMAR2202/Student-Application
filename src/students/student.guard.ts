import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class StudentGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const isStudent = request.headers['x-is-student'];

     if (isStudent !== 'true') {
      throw new UnauthorizedException(
        'Access denied. Student header missing.');
    }
    return true;
  } 
}  