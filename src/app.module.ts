import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';

import { typeOrmOptions } from './config/type-orm-module.config';
import { AuthModule } from './auth/auth.module';
import envValidation from './config/env.validation';
import databaseConfig from './config/database.config';
// import jwtConfig from './config/jwt.config';
import { JwtModule } from '@nestjs/jwt';

const ENV = process.env.NODE_ENV;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !ENV ? '.env' : `.env.${ENV}`,
      load: [databaseConfig],
      validationSchema: envValidation,
    }),
    // ConfigModule.forFeature(jwtConfig),
    JwtModule.register({ global: true }),
    TypeOrmModule.forRootAsync(typeOrmOptions),
    UserModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
