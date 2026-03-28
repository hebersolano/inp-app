import { forwardRef, Module } from '@nestjs/common';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/user/user.module';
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
    // resolve circular dependencies
    forwardRef(() => UserModule),
  ],
  exports: [HashingProvider],
})
export class AuthModule {}
