import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/user/user.module';
import jwtConfig from 'src/config/jwt.config';
import { HashingProvider } from './auth-providers/hashing.provider';
import { BcryptProvider } from './auth-providers/bcrypt.provider';
import { TokenProvider } from './auth-providers/token.provider';

@Module({
  controllers: [AuthController],
  providers: [
    {
      // When HashingProvider is use, BcryptProvider is inject instead
      provide: HashingProvider,
      useClass: BcryptProvider,
    },
    TokenProvider,
    AuthService,
  ],
  imports: [
    // makes config available for this module
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
    // resolve circular dependencies
    forwardRef(() => UserModule),
  ],
})
export class AuthModule {}
