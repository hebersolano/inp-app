import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';

import { typeOrmOptions } from './config/type-orm-module.config';
import { AuthModule } from './auth/auth.module';
import envValidation from './config/env.validation';
import databaseConfig from './config/database.config';
import { AuthenticationGuard } from './auth/auth-guards/authentication.guard';
import { AccessTokenGuard } from './auth/auth-guards/access-token.guard';
import { PplModule } from './ppl/ppl.module';
import jwtConfig from './config/jwt.config';

const ENV = process.env.NODE_ENV;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !ENV ? '.env' : `.env.${ENV}`,
      load: [databaseConfig, jwtConfig],
      validationSchema: envValidation,
    }),
    JwtModule.register({ global: true }),
    TypeOrmModule.forRootAsync(typeOrmOptions),
    UserModule,
    AuthModule,
    PplModule,
  ],
  controllers: [AppController],
  providers: [
    { provide: APP_GUARD, useClass: AuthenticationGuard },
    AccessTokenGuard,
    AppService,
  ],
})
export class AppModule {}
