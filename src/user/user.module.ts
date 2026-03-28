import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user-entities/user.entity';
import { UserService } from './user.service';
import { AuthModule } from 'src/auth/auth.module';
// import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [UserController],
  imports: [
    TypeOrmModule.forFeature([User]),
    //  forwardRef(() => AuthModule),
    AuthModule,
  ],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
