import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../const/constants';
import { User } from 'src/user/entity/user.entity';

interface AuthenticatedRequest extends Request {
  user: User;
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user: User = request.user;

    if (!user) {
      throw new ForbiddenException('Пользователь не аутентифицирован.');
    }

    if (!user.roles || !Array.isArray(user.roles)) {
      throw new ForbiddenException(
        'У пользователя нет ролей или они некорректны.',
      );
    }

    const hasRequiredRole = requiredRoles.some((role) =>
      user.roles.includes(role),
    );
    if (!hasRequiredRole) {
      throw new ForbiddenException(
        'Недостаточно прав для доступа к этому ресурсу.',
      );
    }

    return true;
  }
}
