import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { AccessTokenData } from 'src/auth/auth-interfaces/user-payload.type';

// request key where jwt token payload is store
export const USER_KEY = 'user';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,

    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // extract request from the execution context
    const request = context.switchToHttp().getRequest<Request>();
    // extract token form the header
    const token = this.extractTokenFromHeader(request);
    if (!token) throw new UnauthorizedException();
    // validate token
    try {
      const payload = await this.jwtService.verifyAsync<AccessTokenData>(
        token,
        { secret: this.configService.get<string>('jwt.secret') },
      );

      request[USER_KEY] = payload;
    } catch {
      throw new UnauthorizedException();
    }

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const authorization = request.headers.authorization;
    if (!authorization) return undefined;
    const [type, token] = authorization.split(' ');
    return type === 'Bearer' ? token : undefined;
  }
}
