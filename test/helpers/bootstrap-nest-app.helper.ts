import { INestApplication } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
// import databaseConfig from 'src/config/database.config';
// import envValidation from 'src/config/env.validation';
// import jwtConfig from 'src/config/jwt.config';
import { App } from 'supertest/types';

// const ENV = process.env.NODE_ENV;

export async function bootstrapNestApp(): Promise<INestApplication<App>> {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule, ConfigModule],
    providers: [ConfigService],
  }).compile();

  const app = moduleFixture.createNestApplication<INestApplication<App>>();
  await app.init();
  return app;
}
